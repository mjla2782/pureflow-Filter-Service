import { readFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { Router } from 'express'
import { query } from '../db.js'
import { authMiddleware } from '../auth.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const STRIPE_KEY = readFileSync(resolve(__dirname, '..', '..', '..', '..', 'shared', 'secrets', 'stripe_key.txt'), 'utf8').trim()

const PRICE_MAP = {
  basic: {
    monthly: 'price_1TqNnzCinQw2xamG2jp8AqO5',
    quarterly: 'price_1TqjaFCinQw2xamGC6PzCrMY',
    annual: 'price_1TqjZFCinQw2xamGETowVISk',
  },
  premium: {
    monthly: 'price_1TqNnzCinQw2xamGMW3BCAj5',
    quarterly: 'price_1TqjaFCinQw2xamGl5QiFuks',
    annual: 'price_1TqjZGCinQw2xamG6rv8c8FF',
  },
  allergy: {
    monthly: 'price_1TqNo0CinQw2xamG0mfhC0Bw',
    quarterly: 'price_1TqjaFCinQw2xamGWgkl2AOC',
    annual: 'price_1TqjZGCinQw2xamGEk3zxAH1',
  },
}

const DOMAIN = process.env.DOMAIN || 'http://localhost:3000'

const router = Router()

// POST /api/stripe/create-checkout-session
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { tier, interval, customerId, customerEmail, successUrl, cancelUrl } = req.body

    const tierKey = tier || 'premium'
    const intervalKey = interval || 'monthly'

    // Look up the correct price ID
    const priceId = PRICE_MAP[tierKey]?.[intervalKey]

    if (!priceId) {
      return res.status(400).json({ error: `Invalid tier/interval: ${tierKey}/${intervalKey}` })
    }

    // Create Checkout Session via Stripe API
    const params = new URLSearchParams({
      'mode': 'subscription',
      'payment_method_types[]': 'card',
      'line_items[0][price]': priceId,
      'line_items[0][quantity]': '1',
      'success_url': successUrl || `${DOMAIN}/dashboard?checkout=success`,
      'cancel_url': cancelUrl || `${DOMAIN}/pricing`,
    })

    if (customerEmail) {
      params.append('customer_email', customerEmail)
    }

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
    })

    const session = await response.json()

    if (!response.ok) {
      console.error('Stripe error:', session)
      return res.status(400).json({ error: session.error?.message || 'Failed to create checkout session' })
    }

    // Store the checkout session ID with customer if provided
    if (customerId) {
      query(`UPDATE customers SET stripe_subscription_id = '${session.id}' WHERE id = '${customerId}'`)
    }

    res.json({ sessionUrl: session.url, sessionId: session.id })
  } catch (err) {
    console.error('Create checkout error:', err)
    res.status(500).json({ error: 'Failed to create checkout session' })
  }
})

// POST /api/stripe/customer-portal
router.post('/customer-portal', authMiddleware, async (req, res) => {
  try {
    const { customerId } = req.body

    // Get the Stripe customer ID from the subscription
    const subs = query(`SELECT stripe_subscription_id FROM customers WHERE id = '${customerId || req.user.id}'`)
    if (subs.length === 0 || !subs[0].stripe_subscription_id) {
      return res.status(400).json({ error: 'No subscription found. Please subscribe first.' })
    }

    // First, get the checkout session to find the Stripe customer ID
    const sessionRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${subs[0].stripe_subscription_id}`, {
      headers: { 'Authorization': `Bearer ${STRIPE_KEY}` },
    })
    const session = await sessionRes.json()
    const stripeCustomerId = session.customer

    if (!stripeCustomerId) {
      return res.status(400).json({ error: 'Could not find Stripe customer' })
    }

    // Create billing portal session
    const portalParams = new URLSearchParams({
      'customer': stripeCustomerId,
      'return_url': `${DOMAIN}/dashboard`,
    })

    const portalRes = await fetch('https://api.stripe.com/v1/billing_portal/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: portalParams,
    })

    const portal = await portalRes.json()

    if (!portalRes.ok) {
      console.error('Portal error:', portal)
      return res.status(400).json({ error: portal.error?.message || 'Failed to create portal session' })
    }

    res.json({ url: portal.url })
  } catch (err) {
    console.error('Customer portal error:', err)
    res.status(500).json({ error: 'Failed to create customer portal session' })
  }
})

// GET /api/stripe/prices — Return the price IDs for frontend
router.get('/prices', (req, res) => {
  res.json(PRICE_MAP)
})

// POST /api/stripe/webhook — Stripe webhook endpoint
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object
        const customerEmail = session.customer_email || session.customer_details?.email
        const subscriptionId = session.subscription

        // Update customer's subscription status
        if (customerEmail) {
          query(`UPDATE customers SET stripe_subscription_id = '${subscriptionId}' WHERE email = '${customerEmail.replace(/'/g, "''")}'`)
          query(`UPDATE subscriptions SET stripe_subscription_id = '${subscriptionId}', status = 'active' WHERE customer_id = (SELECT id FROM customers WHERE email = '${customerEmail.replace(/'/g, "''")}')`)
        }
        break
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object
        const status = subscription.status === 'active' ? 'active' : 'cancelled'

        query(`UPDATE subscriptions SET status = '${status}', updated_at = datetime('now') WHERE stripe_subscription_id = '${subscription.id}'`)
        break
      }
    }

    res.json({ received: true })
  } catch (err) {
    console.error('Webhook error:', err)
    res.status(500).json({ error: 'Webhook processing failed' })
  }
})

export default router
export { PRICE_MAP }