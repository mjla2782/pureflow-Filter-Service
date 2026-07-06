import { Router } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { query } from '../db.js'
import { authMiddleware } from '../auth.js'

const router = Router()

// All routes require auth
router.use(authMiddleware)

// GET /api/account — Get current customer profile
router.get('/', (req, res) => {
  try {
    const customers = query(`SELECT * FROM customers WHERE id = '${req.user.id}'`)
    if (customers.length === 0) {
      return res.status(404).json({ error: 'Customer not found' })
    }
    const c = customers[0]
    res.json({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      address: c.address,
      city: c.city,
      zip: c.zip,
      filterSize: c.filter_size,
      airHandlerModel: c.air_handler_model,
      filterTier: c.filter_tier,
      schedule: c.schedule,
      multiUnitCount: c.multi_unit_count,
      createdAt: c.created_at,
    })
  } catch (err) {
    console.error('Get account error:', err)
    res.status(500).json({ error: 'Failed to get account' })
  }
})

// PUT /api/account — Update profile
router.put('/', (req, res) => {
  try {
    const { name, phone, address, city, zip, filterSize, airHandlerModel, filterTier, schedule, multiUnitCount } = req.body
    const safe = (v) => (v || '').replace(/'/g, "''")

    const updates = []
    if (name !== undefined) updates.push(`name = '${safe(name)}'`)
    if (phone !== undefined) updates.push(`phone = '${safe(phone)}'`)
    if (address !== undefined) updates.push(`address = '${safe(address)}'`)
    if (city !== undefined) updates.push(`city = '${safe(city)}'`)
    if (zip !== undefined) updates.push(`zip = '${safe(zip)}'`)
    if (filterSize !== undefined) updates.push(`filter_size = '${safe(filterSize)}'`)
    if (airHandlerModel !== undefined) updates.push(`air_handler_model = '${safe(airHandlerModel)}'`)
    if (filterTier !== undefined) updates.push(`filter_tier = '${safe(filterTier)}'`)
    if (schedule !== undefined) updates.push(`schedule = '${safe(schedule)}'`)
    if (multiUnitCount !== undefined) updates.push(`multi_unit_count = ${parseInt(multiUnitCount) || 1}`)
    updates.push("updated_at = datetime('now')")

    query(`UPDATE customers SET ${updates.join(', ')} WHERE id = '${req.user.id}'`)

    res.json({ success: true })
  } catch (err) {
    console.error('Update account error:', err)
    res.status(500).json({ error: 'Failed to update account' })
  }
})

// GET /api/account/deliveries — Delivery history
router.get('/deliveries', (req, res) => {
  try {
    const deliveries = query(`
      SELECT * FROM deliveries WHERE customer_id = '${req.user.id}'
      ORDER BY scheduled_date DESC LIMIT 20
    `)
    res.json(deliveries)
  } catch (err) {
    console.error('Get deliveries error:', err)
    res.status(500).json({ error: 'Failed to get deliveries' })
  }
})

// PUT /api/account/schedule — Update delivery schedule/frequency
router.put('/schedule', (req, res) => {
  try {
    const { schedule, nextDelivery } = req.body
    const updates = []
    if (schedule) updates.push(`schedule = '${schedule.replace(/'/g, "''")}'`)
    if (nextDelivery) updates.push(`next_delivery = '${nextDelivery.replace(/'/g, "''")}'`)
    updates.push("updated_at = datetime('now')")

    query(`UPDATE customers SET ${updates.join(', ')} WHERE id = '${req.user.id}'`)
    query(`UPDATE subscriptions SET ${updates.join(', ')} WHERE customer_id = '${req.user.id}'`)

    res.json({ success: true })
  } catch (err) {
    console.error('Update schedule error:', err)
    res.status(500).json({ error: 'Failed to update schedule' })
  }
})

// POST /api/account/refer — Refer a friend
router.post('/refer', (req, res) => {
  try {
    const { referredEmail } = req.body
    if (!referredEmail) {
      return res.status(400).json({ error: 'Referred email is required' })
    }

    const id = uuidv4()
    const safeEmail = referredEmail.replace(/'/g, "''")
    query(`INSERT INTO referrals (id, referrer_id, referred_email) VALUES ('${id}', '${req.user.id}', '${safeEmail}')`)

    res.status(201).json({ success: true, message: 'Referral recorded! When they sign up, both you and your friend get a free filter.' })
  } catch (err) {
    console.error('Referral error:', err)
    res.status(500).json({ error: 'Failed to create referral' })
  }
})

export default router