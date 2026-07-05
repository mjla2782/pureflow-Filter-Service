import { Link } from 'react-router-dom'

const steps = [
  {
    number: '1',
    title: 'Sign Up Online',
    desc: 'Tell us your filter size (or your air handler model number) and choose your schedule. Our system tracks everything so you never have to remember.',
  },
  {
    number: '2',
    title: 'We Arrive on Schedule',
    desc: 'A licensed HVAC pro arrives at your door with your fresh filter. No missed appointments, no hassle.',
  },
  {
    number: '3',
    title: 'Inspect Your System',
    desc: 'While replacing the filter, we perform a visual inspection of your HVAC system — checking for leaks, unusual noises, or potential issues.',
  },
  {
    number: '4',
    title: 'You Get a Report',
    desc: 'After each visit, you\'ll receive a digital report summarizing what we found. If anything needs attention, we\'ll let you know right away.',
  },
  {
    number: '5',
    title: 'Breathe Easy',
    desc: 'Your system runs more efficiently, your air is cleaner, and you never have to think about filters again. We handle it all.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">How It Works</h1>
          <p className="section-subheading">From signup to clean air — here's how PureFlow makes filter replacement effortless.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={step.number} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-500 text-white font-bold text-lg flex items-center justify-center shrink-0">
                    {step.number}
                  </div>
                  {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-brand-200 mt-2" />}
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Ready to get started?</h2>
          <p className="mt-3 text-brand-100">Sign up today and experience the PureFlow difference.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-3 rounded-lg hover:bg-brand-50 transition-colors">Get Started Now &rarr;</Link>
        </div>
      </section>
    </>
  )
}