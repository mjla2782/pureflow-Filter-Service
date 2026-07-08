import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { PRICES, INTERVALS, STRIPE_PRICE_IDS } from '../data/pricing'

const planNames: Record<string, string> = {
  basic: 'Basic (MERV 8)',
  premium: 'Premium (MERV 11)',
  allergy: 'Allergy (MERV 13)',
}

export default function Signup() {
  const [searchParams] = useSearchParams()
  const selectedPlan = searchParams.get('plan') || 'premium'
  const selectedInterval = searchParams.get('interval') || 'monthly'

  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', address: '', city: '', zip: '',
    filterSize: '', filterTier: selectedPlan, schedule: selectedInterval,
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    setForm((prev) => ({ ...prev, filterTier: selectedPlan, schedule: selectedInterval }))
  }, [selectedPlan, selectedInterval])

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup(form)

      const token = localStorage.getItem('pureflow_token')
      const priceId = STRIPE_PRICE_IDS[form.filterTier]?.[form.schedule]
      if (!priceId) {
        navigate('/dashboard')
        return
      }

      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          priceId,
          tier: form.filterTier,
          interval: form.schedule,
          customerEmail: form.email,
          successUrl: `${window.location.origin}/dashboard?checkout=success`,
          cancelUrl: `${window.location.origin}/signup`,
        }),
      })
      const data = await res.json()
      if (data.sessionUrl) window.location.href = data.sessionUrl
      else navigate('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const price = form.filterTier && form.schedule ? PRICES[form.filterTier]?.[form.schedule] : null
  const intervalLabel = INTERVALS.find((i) => i.id === form.schedule)

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 text-center">Create Your Account</h1>
        <p className="text-gray-600 text-center mt-2">Never remember to change your filter again.</p>

        {planNames[form.filterTier] && price && (
          <div className="mt-4 bg-brand-50 border border-brand-200 text-brand-800 text-sm rounded-lg p-3 text-center font-medium">
            {planNames[form.filterTier]} — {price.display}/{intervalLabel?.label || 'mo'}
          </div>
        )}

        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input type="text" value={form.name} onChange={update('name')} required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input type="email" value={form.email} onChange={update('email')} required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
            <input type="password" value={form.password} onChange={update('password')} required minLength={6} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" value={form.phone} onChange={update('phone')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter Size</label>
              <input type="text" value={form.filterSize} onChange={update('filterSize')} placeholder="e.g. 20x20x1" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
              <select value={form.filterTier} onChange={update('filterTier')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition">
                <option value="basic">Basic (MERV 8)</option>
                <option value="premium">Premium (MERV 11)</option>
                <option value="allergy">Allergy (MERV 13)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Billing</label>
              <select value={form.schedule} onChange={update('schedule')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition">
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="annual">Annual (Best Value)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
            <input type="text" value={form.address} onChange={update('address')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" value={form.city} onChange={update('city')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
              <input type="text" value={form.zip} onChange={update('zip')} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3 disabled:opacity-50">
            {loading ? 'Creating account...' : `Create Account & Subscribe`}
          </button>
          <p className="text-xs text-gray-400 text-center">By signing up, you authorize recurring payments. Cancel anytime.</p>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-brand-600 hover:underline font-medium">Sign In</Link>
        </p>
      </div>
    </div>
  )
}