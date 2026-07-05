import { Link } from 'react-router-dom'

const benefits = [
  { icon: '💰', title: 'Earn Commission', desc: 'Get paid for every client you refer who signs up for a PureFlow subscription.' },
  { icon: '🏠', title: 'Delight Your Clients', desc: 'Give new homeowners a valuable service they actually need — filter replacement with pro inspection.' },
  { icon: '🔄', title: 'Recurring Revenue', desc: 'Earn on every renewal, not just the first sale. Passive income from past closings.' },
  { icon: '⭐', title: 'Stand Out', desc: 'Offer something your competitors don\'t — a real, tangible service that adds value at closing.' },
  { icon: '📋', title: 'Easy Onboarding', desc: 'We handle everything. Just refer, and we take care of the rest.' },
  { icon: '🤝', title: 'Trusted Partner', desc: 'Licensed, insured, professional. Your reputation is safe with us.' },
]

export default function Agents() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Real Estate Partner Program</span>
            <h1 className="section-heading mt-2">Earn commissions while delighting your clients</h1>
            <p className="section-subheading">Give every new homeowner the gift of clean air — and earn recurring income from your referrals.</p>
            <Link to="/contact" className="btn-primary mt-8">Become a Partner</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading">Why partner with PureFlow?</h2>
            <p className="section-subheading">The perfect closing gift that keeps giving — for you and your clients.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-gray-50 rounded-xl p-6">
                <span className="text-3xl block mb-3">{b.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How It Works for Agents</h2>
              <ol className="mt-6 space-y-4">
                {[
                  'Sign up for our partner program — it\'s free',
                  'Refer clients at closing or during the home-buying process',
                  'We handle the onboarding, filter setup, and all service',
                  'You earn a commission on every subscription — including renewals',
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
              <Link to="/contact" className="btn-primary mt-8">Join the Partner Program</Link>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What agents are saying</h3>
              <div className="space-y-6">
                <blockquote>
                  <p className="text-gray-600 italic">&ldquo;PureFlow has been a game-changer for my closings. My clients love the free filter service, and I love the recurring commissions.&rdquo;</p>
                  <cite className="text-sm text-gray-500 mt-2 block">&mdash; Sarah M., Realtor</cite>
                </blockquote>
                <blockquote>
                  <p className="text-gray-600 italic">&ldquo;Finally, a partner that actually makes me look good to my clients. Professional, reliable, and easy to work with.&rdquo;</p>
                  <cite className="text-sm text-gray-500 mt-2 block">&mdash; James R., Broker</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Ready to grow your business and delight your clients?</h2>
          <p className="mt-3 text-brand-100">Join the PureFlow Partner Program today — it's free to sign up.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-3 rounded-lg hover:bg-brand-50 transition-colors">Become a Partner &rarr;</Link>
        </div>
      </section>
    </>
  )
}