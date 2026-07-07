import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const priceIds: Record<string, string> = {
  basic: 'price_1TqNnzCinQw2xamG2jp8AqO5',
  premium: 'price_1TqNnzCinQw2xamGMW3BCAj5',
  allergy: 'price_1TqNo0CinQw2xamG0mfhC0Bw',
}

const tiers = [
  {
    id: 'basic',
    name: 'Basic',
    filter: 'Standard (MERV 8)',
    price: '$14.99',
    period: '/mo',
    desc: 'Great for standard home systems. Catches dust, pollen, and common airborne particles.',
    features: [
      'Standard MERV 8 filter delivered monthly',
      'Professional installation & old filter disposal',
      'Basic system inspection each visit',
      'Online account dashboard',
      'Flexible rescheduling',
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    filter: 'Premium (MERV 11)',
    price: '$18.99',
    period: '/mo',
    desc: 'Enhanced filtration for better air quality. Ideal for homes with pets or allergies.',
    stripeUrl: 'https://buy.stripe.com/bJecN5dUM4Lp7MT2Ry7Vm05',
    features: [
      'Premium MERV 11 filter delivered monthly',
      'Professional installation & old filter disposal',
      'Basic system inspection each visit',
      'Online account dashboard',
      'Flexible rescheduling',
      'Better pet dander & allergen control',
    ],
    popular: true,
  },
  {
    id: 'allergy',
    name: 'Allergy',
    filter: 'Allergy (MERV 13)',
    price: '$22.99',
    period: '/mo',
    desc: 'Maximum protection. Captures microscopic particles — perfect for allergy sufferers.',
    stripeUrl: 'https://buy.stripe.com/3cI6oH03Wfq3gjp4ZG7Vm06',
    features: [
      'Allergy MERV 13 filter delivered monthly',
      'Professional installation & old filter disposal',
      'Basic system inspection each visit',
      'Online account dashboard',
      'Flexible rescheduling',
      'Maximum allergen & particle capture',
    ],
    popular: false,
  },
]

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null)
  const { customer } = useAuth()
  const navigate = useNavigate()

  const handleSubscribe = async (tierId: string) => {
    setLoading(tierId)

    try {
      if (!customer) {
        // Not logged in — redirect to signup with the selected plan
        navigate(`/signup?plan=${tierId}`)
        return
      }

      const token = localStorage.getItem('pureflow_token')
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          priceId: priceIds[tierId],
          customerId: customer.id,
          customerEmail: customer.email,
        }),
      })

      const data = await res.json()
      if (data.sessionUrl) {
        window.location.href = data.sessionUrl
      } else {
        alert(data.error || 'Failed to start checkout')
      }
    } catch (err) {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">Simple, Transparent Pricing</h1>
          <p className="section-subheading">
            Never remember to change your filter again. We deliver, install, and dispose of old filter for one low monthly price.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  tier.popular
                    ? 'bg-white ring-2 ring-brand-500 shadow-xl scale-105'
                    : 'bg-gray-50 shadow-sm'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                <p className="text-sm text-brand-600 font-medium mt-1">{tier.filter}</p>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-extrabold text-gray-900">{tier.price}</span>
                  <span className="text-gray-500 text-lg">{tier.period}</span>
                </div>
                <p className="text-sm text-gray-600 mb-6">{tier.desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSubscribe(tier.id)}
                  disabled={loading === tier.id}
                  className={`block text-center w-full py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 ${
                    tier.popular
                      ? 'bg-brand-500 text-white hover:bg-brand-600'
                      : 'bg-gray-800 text-white hover:bg-gray-900'
                  }`}
                >
                  {loading === tier.id ? 'Processing...' : `Choose ${tier.name}`}
                </button>
              </div>
            ))}
          </div>

          {/* Multi-unit note */}
          <div className="max-w-3xl mx-auto mt-12 bg-gray-50 rounded-2xl p-6 text-center">
            <h3 className="font-bold text-gray-900 text-lg">Have more than one system?</h3>
            <p className="text-gray-600 mt-2">
              Additional units in the same home are just <strong>$8–$10/mo each</strong>. 
              Same great service — every filter delivered, installed, and inspected.
            </p>
            <Link to="/contact" className="btn-secondary mt-4 inline-block">Contact Us for Multi-Unit Pricing</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading">Not sure which tier is right?</h2>
          <p className="section-subheading">
            Most homes do great with Premium (MERV 11). Have allergies? Go with Allergy (MERV 13). 
            Not sure what you need? Contact us and we'll help you find the perfect fit.
          </p>
          <Link to="/contact" className="btn-primary mt-8">Talk to Us</Link>
        </div>
      </section>
    </>
  )
}