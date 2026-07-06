import { useAuth } from '../context/AuthContext'
import DashboardLayout from './DashboardLayout'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { customer } = useAuth()

  const tierLabel = { basic: 'Basic (MERV 8)', premium: 'Premium (MERV 11)', allergy: 'Allergy (MERV 13)' }
  const scheduleLabel = { monthly: 'Monthly', quarterly: 'Quarterly', custom: 'Custom' }

  return (
    <DashboardLayout>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="text-sm text-gray-500 font-medium">Filter Plan</div>
          <div className="text-xl font-bold text-gray-900 mt-1">{tierLabel[customer?.filterTier as keyof typeof tierLabel] || 'Premium (MERV 11)'}</div>
          <div className="text-sm text-gray-500 mt-1">{scheduleLabel[customer?.schedule as keyof typeof scheduleLabel] || 'Monthly'}</div>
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
              <div><div className="font-medium text-gray-900 text-sm">Change Schedule</div><div className="text-xs text-gray-500">Switch between monthly, quarterly, or custom</div></div>
            </Link>
            <Link to="/dashboard/refer" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <span className="text-xl">🎁</span>
              <div><div className="font-medium text-gray-900 text-sm">Refer a Friend</div><div className="text-xs text-gray-500">Both get a free filter</div></div>
            </Link>
            <a href="https://buy.stripe.com/bJecN5dUM4Lp7MT2Ry7Vm05" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
              <span className="text-xl">💳</span>
              <div><div className="font-medium text-gray-900 text-sm">Update Payment</div><div className="text-xs text-gray-500">Manage your subscription billing</div></div>
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}