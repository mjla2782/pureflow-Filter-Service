import { useState } from 'react'
import { Link } from 'react-router-dom'

const serviceZips = ['94501', '94502', '94601', '94602', '94607', '94608', '94609', '94610', '94611', '94612', '94618', '94619', '94702', '94703', '94704', '94705', '94706', '94707', '94708', '94709', '94710', '94801', '94803', '94804', '94805', '94806', '94536', '94538', '94539', '94541', '94542', '94544', '94545', '94546', '94552', '94555', '94560', '94577', '94578', '94579', '94580', '94587', '94588', '94606', '94621']

export default function ZipCheck() {
  const [zip, setZip] = useState('')
  const [result, setResult] = useState<'available' | 'unavailable' | null>(null)
  const [searched, setSearched] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSearched(true)
    setResult(serviceZips.includes(zip.trim()) ? 'available' : 'unavailable')
  }

  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">Check Our Service Area</h1>
          <p className="section-subheading">Enter your ZIP code to see if we serve your neighborhood.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="zip" className="block text-sm font-medium text-gray-700 mb-1">Your ZIP Code</label>
              <input
                type="text"
                id="zip"
                value={zip}
                onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
                placeholder="e.g. 94501"
                className="w-full px-4 py-4 text-center text-2xl rounded-xl border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
                maxLength={5}
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full text-lg py-4">
              Check Availability
            </button>
          </form>

          {searched && (
            <div className={`mt-8 p-6 rounded-2xl text-center ${result === 'available' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              {result === 'available' ? (
                <>
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-green-800">We serve your area!</h3>
                  <p className="text-green-700 mt-2">Great news — PureFlow delivers to ZIP code {zip}. Ready to get started?</p>
                  <a href="https://buy.stripe.com/bJecN5dUM4Lp7MT2Ry7Vm05" target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 inline-block">Get Started</a>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-red-800">Not in our area yet</h3>
                  <p className="text-red-700 mt-2">We're expanding quickly! Leave your email and we'll notify you when we reach {zip}.</p>
                  <div className="mt-4 flex gap-2 max-w-sm mx-auto">
                    <input type="email" placeholder="your@email.com" className="flex-1 px-3 py-2 rounded-lg border border-gray-300 text-sm" />
                    <button className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-900">Notify Me</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading">Currently Serving</h2>
          <p className="section-subheading">We're focused on the East Bay area and expanding fast.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
            {['Oakland', 'Berkeley', 'Alameda', 'San Leandro', 'Hayward', 'Fremont', 'Union City', 'Richmond', 'Albany', 'Emeryville', 'Piedmont', 'Castro Valley'].map((city) => (
              <div key={city} className="flex items-center gap-2 text-gray-700">
                <svg className="w-4 h-4 text-brand-500 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                {city}
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-gray-500">Not in our area? <Link to="/contact" className="text-brand-600 hover:underline">Let us know</Link> where you are — we prioritize expansion based on demand.</p>
        </div>
      </section>
    </>
  )
}