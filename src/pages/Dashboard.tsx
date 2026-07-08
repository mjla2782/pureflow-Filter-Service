import { useAuth } from '../context/AuthContext'
import DashboardLayout from './DashboardLayout'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { PRICES, INTERVALS } from '../data/pricing'

export default function Dashboard() {
  const { customer } = useAuth()
  const [billingLoading, setBillingLoading] = useState(false)
  const [extraOrdering, setExtraOrdering] = useState(false)
  const [extraQty, setExtraQty] = useState(1)
  const [orderMsg, setOrderMsg] = useState('')

  const tierLabel: Record<string, string> = { basic: 'Basic (MERV 8)', premium: 'Premium (MERV 11)', allergy: 'Allergy (MERV 13)' }
  const intervalLabel: Record<string, string> = { monthly: 'Monthly', quarterly: 'Quarterly', annual: 'Annual' }

  const handleManageBilling = async () => {
    setBillingLoading(true)
    try {
      const token = localStorage.getItem('pureflow_token')
      const res = await fetch('/api/stripe/customer-portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ customerId: customer?.id }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url
      else alert(data.error || 'No billing portal available. Subscribe first!')
    } catch { alert('Failed to open billing portal') }
    finally { setBillingLoading(false) }
  }

  const handleOrderExtraFilters = async () => {
    setOrderMsg('')
    try {
      const token = localStorage.getItem('pureflow_token')
      const priceId = customer?.filterTier ? PRICES[customer.filterTier]?.monthly : 'price_1TqNnzCinQw2xamGMW3BCAj5'
      const res = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          priceId,
          tier: customer?.filterTier || 'premium',
          interval: 'monthly',
          customerId: customer?.id,
          customerEmail: customer?.email,
          successUrl: `${window.location.origin}/dashboard?order=success`,
          cancelUrl: `${window.location.origin}/dashboard`,
        }),
      })
      const data = await res.json()
      if (data.sessionUrl) window.location.href = data.sessionUrl
      else setOrderMsg('Could not create order. Please try again.')
    } catch { setOrderMsg('Something went wrong.') }
  }

  // Determine price display
  const priceInfo = customer?.filterTier && customer?.schedule
    ? PRICES[customer.filterTier]?.[customer.schedule]
    : null

  return (
    <DashboardLayout>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium">Filter Plan</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{tierLabel[customer?.filterTier || ''] || 'Premium (MERV 11)'}</div>
          <div className="text-sm text-gray-500 mt-1">
            {intervalLabel[customer?.schedule || ''] || 'Monthly'}
            {priceInfo && <span className="ml-1">— {priceInfo.display}/{customer?.schedule === 'annual' ? 'yr' : customer?.schedule === 'quarterly' ? 'quarter' : 'mo'}</span>}
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium">Filter Size</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{customer?.filterSize || 'Not set'}</div>
          <div className="text-sm text-gray-500 mt-1">{customer?.airHandlerModel ? `Model: ${customer.airHandlerModel}` : 'No model on file'}</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium">Units</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{customer?.multiUnitCount || 1}</div>
          <div className="text-sm text-gray-500 mt-1">System(s) in your home</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3">Account Info</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Name</span><span className="text-gray-900">{customer?.name}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Email</span><span className="text-gray-900">{customer?.email}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Phone</span><span className="text-gray-900">{customer?.phone || '—'}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="text-gray-900 text-right max-w-[200px]">{customer?.address ? `${customer.address}, ${customer.city} ${customer.zip}` : '—'}</span></div>
          </div>
          <Link to="/dashboard/settings" className="mt-4 text-brand-600 text-sm font-medium hover:underline inline-block">Edit Profile &rarr;</Link>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/dashboard/settings" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <span className="text-xl">📅</span>
              <div><div className="font-medium text-gray-900 text-sm">Change Plan or Schedule</div><div className="text-xs text-gray-500">Switch tier, billing interval, or frequency</div></div>
            </Link>
            <Link to="/dashboard/refer" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <span className="text-xl">🎁</span>
              <div><div className="font-medium text-gray-900 text-sm">Refer a Friend</div><div className="text-xs text-gray-500">Both get a free filter</div></div>
            </Link>
            <button onClick={handleOrderExtraFilters} className="w-full flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-left">
              <span className="text-xl">🛒</span>
              <div><div className="font-medium text-gray-900 text-sm">Order Extra Filters</div><div className="text-xs text-gray-500">One-time purchase of additional filters</div></div>
            </button>
            {orderMsg && <p className="text-sm text-red-600">{orderMsg}</p>}
            <button onClick={handleManageBilling} disabled={billingLoading} className="w-full flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors text-left disabled:opacity-50">
              <span className="text-xl">💳</span>
              <div><div className="font-medium text-gray-900 text-sm">Manage Billing</div><div className="text-xs text-gray-500">{billingLoading ? 'Loading...' : 'Update payment or view invoices'}</div></div>
            </button>
          </div>
        </div>
      </div>

      {/* Review request reminder */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
        <span className="font-medium">💬 Love PureFlow?</span> Leave us a Google review!{' '}
        <a href="https://g.page/r/your-place-id/review" target="_blank" rel="noopener noreferrer" className="underline font-medium hover:text-blue-600">
          Write a Review &rarr;
        </a>
      </div>
    </DashboardLayout>
  )
}