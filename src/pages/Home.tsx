import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-800 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              The Home Air Care Membership &middot; Licensed &amp; Insured &middot; 15+ Years Experience
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Never remember to<br />
              <span className="text-brand-600">change your filter</span> again.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
              Subscription filter delivery with a <strong>pro inspection included</strong> every visit.
              We deliver, inspect, and maintain — you breathe easy.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Get Started &rarr;
              </Link>
              <Link to="/how-it-works" className="btn-outline text-lg px-8 py-4">
                How It Works
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Free Inspection
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Flexible Schedule
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Local Service
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Filter delivery. Pro inspection. Peace of mind.</h2>
            <p className="section-subheading">Every visit includes a basic HVAC system check by a licensed pro — catching small issues before they become expensive repairs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🔄', title: 'Never Run Out', desc: 'We track your filter size and schedule. No more guessing, no more forgotten changes.' },
              { icon: '🔍', title: 'Pro Inspection', desc: 'Every delivery includes a basic system check — early warnings on health, efficiency, and safety.' },
              { icon: '💰', title: 'Save Money', desc: 'Catch problems early, extend equipment life, and improve energy efficiency with clean filters.' },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-md transition-shadow">
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Simple as 1-2-3</h2>
            <p className="section-subheading">From signup to clean air in no time.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Sign Up', desc: 'Tell us your filter size and preferred schedule. We handle the rest.' },
              { step: '02', title: 'We Deliver & Inspect', desc: 'A licensed pro delivers your filter and performs a basic system inspection.' },
              { step: '03', title: 'Breathe Easy', desc: 'Your HVAC runs efficiently. You get reports. No more filter worries.' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <span className="text-6xl font-extrabold text-brand-100 absolute -top-4 -left-2">{item.step}</span>
                <div className="relative pt-8 pl-2">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/how-it-works" className="btn-secondary">Learn More</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to set it and forget it?</h2>
          <p className="mt-4 text-lg text-brand-100">Join PureFlow and never worry about your HVAC filters again.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-4 rounded-lg hover:bg-brand-50 transition-colors text-lg">
            Get Started Today &rarr;
          </Link>
        </div>
      </section>
    </>
  )
}