import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Monthly',
    price: '$29',
    period: '/mo',
    desc: 'Perfect for homes that want maximum air quality with frequent filter changes.',
    features: [
      'Premium HVAC filter delivered monthly',
      'Basic system inspection each visit',
      'Professional installation',
      'Online account dashboard',
      'Early-warning system reports',
      'Flexible rescheduling',
    ],
    cta: 'Choose Monthly',
    popular: false,
  },
  {
    name: 'Quarterly',
    price: '$79',
    period: '/quarter',
    desc: 'Best value — most homes need a filter change every 3 months. Save compared to monthly.',
    features: [
      'Premium HVAC filter delivered quarterly',
      'Basic system inspection each visit',
      'Professional installation',
      'Online account dashboard',
      'Early-warning system reports',
      'Best value pricing',
    ],
    cta: 'Choose Quarterly',
    popular: true,
  },
  {
    name: 'Custom',
    price: 'Custom',
    period: '',
    desc: 'Have a unique schedule or multi-system home? We\'ll build a plan that fits.',
    features: [
      'Custom replacement frequency',
      'Basic system inspection each visit',
      'Professional installation',
      'Online account dashboard',
      'Multi-system discounts',
      'Dedicated support',
    ],
    cta: 'Contact Us',
    popular: false,
  },
]

export default function Pricing() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">Simple, Transparent Pricing</h1>
          <p className="section-subheading">No hidden fees. No surprises. Just clean air and peace of mind.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-white ring-2 ring-brand-500 shadow-xl scale-105 md:scale-105'
                    : 'bg-gray-50 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  {plan.period && <span className="text-gray-500 text-lg">{plan.period}</span>}
                </div>
                <p className="text-sm text-gray-600 mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`block text-center w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-brand-500 text-white hover:bg-brand-600'
                      : 'bg-gray-800 text-white hover:bg-gray-900'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading">Not sure which plan is right?</h2>
          <p className="section-subheading">Most standard 1-inch filters work great with our quarterly plan. Have a unique system? Contact us and we'll help you find the perfect fit.</p>
          <Link to="/contact" className="btn-primary mt-8">Talk to Us</Link>
        </div>
      </section>
    </>
  )
}