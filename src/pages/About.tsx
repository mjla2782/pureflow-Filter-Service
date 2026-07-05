import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">About PureFlow</h1>
          <p className="section-subheading">15+ years of HVAC expertise — now available as a subscription.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Built by a licensed pro who actually cares</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                PureFlow Filter Service was founded by a certified HVAC technician with over 15 years in the field. 
                After years of seeing homeowners neglect their filters — leading to expensive repairs, poor air quality, 
                and wasted energy — we decided to do something about it.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We're not a giant corporation. We're a local team of licensed professionals who believe that 
                a simple filter change should come with expert eyes on your system. Every visit includes a 
                real inspection by someone who knows HVAC inside and out.
              </p>
            </div>
            <div className="bg-gray-100 rounded-2xl p-8 text-center">
              <div className="w-24 h-24 bg-brand-500 rounded-full mx-auto flex items-center justify-center">
                <span className="text-4xl">🔧</span>
              </div>
              <h3 className="text-xl font-bold mt-4">Licensed &amp; Insured</h3>
              <p className="text-gray-600 text-sm mt-2">Fully licensed HVAC professionals</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 border-t pt-12">
            {[
              { number: '15+', label: 'Years Experience', desc: 'Decades of residential HVAC expertise' },
              { number: '100%', label: 'Licensed Pros', desc: 'Every technician is certified and insured' },
              { number: '5K+', label: 'Filters Changed', desc: 'And counting — we know our stuff' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold text-brand-600">{stat.number}</div>
                <div className="font-semibold text-gray-900 mt-1">{stat.label}</div>
                <p className="text-sm text-gray-500 mt-1">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="section-heading">Why a licensed pro matters</h2>
          <p className="section-subheading">A filter change is simple. A system inspection takes real expertise. Our licensed technicians spot the warning signs that an untrained eye would miss — small issues that turn into $1,000+ repairs.</p>
          <Link to="/services" className="btn-primary mt-8">See What We Check</Link>
        </div>
      </section>
    </>
  )
}