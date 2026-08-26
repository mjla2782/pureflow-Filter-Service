import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { TIERS, INTERVALS, PRICES, FEATURES, STRIPE_PRICE_IDS, MULTI_UNIT_NOTE, PROGRAM_NAME, FILTER_THICKNESS_NOTE, ONE_TIME_NOTE } from '../data/pricing'

export default function Pricing() {
  const [interval, setInterval] = useState('monthly')
  const [loading, setLoading] = useState<string | null>(null)
  const { customer } = useAuth()
  const navigate = useNavigate()

  const handleSubscribe = async (tierId: string) => {
    setLoading(tierId)
    try {
      if (!customer) {
        navigate(`/signup?plan=${tierId}&interval=${interval}`)
        return
      }
      const priceId = STRIPE_PRICE_IDS[tierId][interval]
      const token = localStorage.getItem('pureflow_token')
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ priceId, tier: tierId, interval, customerId: customer.id, customerEmail: customer.email }),
      })
      const data = await res.json()
      if (data.sessionUrl) window.location.href = data.sessionUrl
      else alert(data.error || 'Failed to start checkout')
    } catch { alert('Something went wrong.') }
    finally { setLoading(null) }
  }

  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">{PROGRAM_NAME}</span>
          <h1 className="section-heading mt-2">Simple, Transparent Pricing</h1>
          <p className="section-subheading">Never remember to change your filter again. We deliver, install, and dispose of old filter for one low price.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interval toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-gray-100 rounded-xl p-1">
              {INTERVALS.map((inv) => (
                <button
                  key={inv.id}
                  onClick={() => setInterval(inv.id)}
                  className={`relative px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
                    interval === inv.id
                      ? 'bg-white text-brand-700 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {inv.label}
                  {inv.badge && interval === inv.id && (
                    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                      {inv.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TIERS.map((tier) => {
              const price = PRICES[tier.id][interval]
              const badge = INTERVALS.find((i) => i.id === interval)?.badge
              return (
                <div key={tier.id} className={`relative rounded-2xl p-8 flex flex-col ${tier.popular ? 'bg-white ring-2 ring-brand-500 shadow-xl scale-105' : 'bg-gray-50 shadow-sm'}`}>
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                  )}
                  <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                  <p className="text-sm text-brand-600 font-medium mt-1">{tier.filter}</p>
                  <div className="mt-4 mb-2 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-gray-900">{price.display}</span>
                    <span className="text-gray-500 text-lg">/{interval === 'annual' ? 'yr' : interval === 'quarterly' ? 'quarter' : 'mo'}</span>
                    {badge && <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{badge}</span>}
                  </div>
                  <p className="text-sm text-gray-600 mb-6">{tier.desc}</p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {FEATURES.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                        <svg className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => handleSubscribe(tier.id)} disabled={loading === tier.id}
                    className={`block text-center w-full py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 ${tier.popular ? 'bg-brand-500 text-white hover:bg-brand-600' : 'bg-gray-800 text-white hover:bg-gray-900'}`}
                  >
                    {loading === tier.id ? 'Processing...' : `Choose ${tier.name}`}
                  </button>
                </div>
              )
            })}
          </div>

          {/* Fine print */}
          <p className="text-xs text-gray-400 text-center mt-8 max-w-xl mx-auto">{FILTER_THICKNESS_NOTE}</p>

          <div className="max-w-3xl mx-auto mt-8 bg-gray-50 rounded-2xl p-6 text-center">
            <h3 className="font-bold text-gray-900 text-lg">Have more than one system?</h3>
            <p className="text-gray-600 mt-2">{MULTI_UNIT_NOTE}</p>
            <Link to="/contact" className="btn-secondary mt-4 inline-block">Contact Us for Multi-Unit Pricing</Link>
          </div>

          {/* One-time service */}
          <div className="max-w-3xl mx-auto mt-6 bg-white border border-gray-200 rounded-2xl p-6 text-center">
            <h3 className="font-bold text-gray-900 text-lg">Not ready to subscribe?</h3>
            <p className="text-gray-600 mt-2">{ONE_TIME_NOTE}</p>
            <Link to="/contact" className="btn-outline mt-4 inline-block">Request One-Time Service</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading">Not sure which plan is right?</h2>
          <p className="section-subheading">Most homes do great with Premium (MERV 11). Have allergies? Go with Allergy (MERV 13). Not sure? Contact us.</p>
          <Link to="/contact" className="btn-primary mt-8">Talk to Us</Link>
        </div>
      </section>
    </>
  )
}