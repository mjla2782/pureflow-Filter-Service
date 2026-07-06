import { useState } from 'react'
import DashboardLayout from './DashboardLayout'

export default function ReferPage() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setMessage('')

    try {
      const token = localStorage.getItem('pureflow_token')
      const res = await fetch('/api/account/refer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ referredEmail: email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'Referral sent!')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Failed to send referral')
      }
    } catch {
      setStatus('error')
      setMessage('Network error. Please try again.')
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center mb-6">
          <span className="text-5xl block mb-4">🎁</span>
          <h2 className="text-2xl font-bold text-gray-900">Refer a Friend</h2>
          <p className="text-gray-600 mt-2">Share PureFlow with your friends and family — you both get a <strong>free filter</strong> when they sign up!</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          {status === 'success' ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Thanks for referring!</h3>
              <p className="text-gray-600 mt-2">{message}</p>
              <button onClick={() => setStatus('idle')} className="btn-secondary mt-4">Refer Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Friend's Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="friend@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none transition" />
              </div>
              {status === 'error' && message && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">{message}</div>
              )}
              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full py-3 disabled:opacity-50">
                {status === 'sending' ? 'Sending...' : 'Send Referral'}
              </button>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}