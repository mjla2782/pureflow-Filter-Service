import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">Our Services</h1>
          <p className="section-subheading">Everything you need to keep your HVAC system running at its best.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Included with every plan</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-4">Filter Delivery &amp; Installation</h2>
              <ul className="space-y-3 text-gray-600">
                {[
                  'Premium-quality HVAC filters delivered to your door',
                  'Professional installation by a licensed technician',
                  'Customizable schedule — monthly, quarterly, or custom',
                  'We track your filter size so you never have to remember',
                  'Eco-friendly disposal of your old filter',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <span className="text-6xl">🔄</span>
              <h3 className="text-xl font-bold mt-4 mb-2">Filter Subscriptions</h3>
              <p className="text-gray-600">Starting at just $14.99/mo</p>
              <Link to="/pricing" className="btn-primary mt-4">View Pricing</Link>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-50 rounded-2xl p-8 text-center order-2 md:order-1">
              <span className="text-6xl">🔍</span>
              <h3 className="text-xl font-bold mt-4 mb-2">System Inspection</h3>
              <p className="text-gray-600">Included free with every visit</p>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Included with every visit</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-4">Basic HVAC System Check</h2>
              <ul className="space-y-3 text-gray-600">
                {[
                  'Visual inspection of air handler and furnace',
                  'Check for unusual noises, leaks, or odors',
                  'Thermostat operation verification',
                  'Condensate drain check for clogs',
                  'Early warning report on system health',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-brand-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading">Optional Add-On Services</h2>
          <p className="section-subheading">Need more than a filter change? Our licensed pros can help.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { title: 'HVAC Repair', desc: 'If our inspection finds an issue, we can provide a repair quote and fix it fast.', icon: '🔧' },
              { title: 'System Tune-Up', desc: 'Full system maintenance — clean coils, check refrigerant, tighten connections.', icon: '⚙️' },
              { title: 'Indoor Air Quality', desc: 'Air purifier installation, humidity control, and duct cleaning recommendations.', icon: '💨' },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Ready to start breathing easier?</h2>
          <p className="mt-3 text-brand-100">Sign up today and get your first inspection free.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-3 rounded-lg hover:bg-brand-50 transition-colors">Get Started</Link>
        </div>
      </section>
    </>
  )
}