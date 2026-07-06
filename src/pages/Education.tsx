import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Why Changing Your HVAC Filter Matters',
    summary: 'A dirty filter doesn\'t just reduce air quality — it forces your system to work harder, costing you money and shortening its lifespan.',
    readTime: '3 min read',
  },
  {
    title: 'MERV Ratings Explained: What Filter Do You Need?',
    summary: 'MERV 8, 11, or 13? We break down what each rating means for your home\'s air quality and your HVAC system.',
    readTime: '4 min read',
  },
  {
    title: 'How Often Should You Really Change Your Filter?',
    summary: 'The answer depends on your home, your system, and your lifestyle. Here\'s a simple guide to find your ideal schedule.',
    readTime: '3 min read',
  },
  {
    title: 'Signs Your HVAC System Needs Attention',
    summary: 'Unusual noises, uneven temperatures, higher bills — learn the early warning signs that your system needs a pro\'s eyes.',
    readTime: '5 min read',
  },
  {
    title: 'The Hidden Cost of Neglecting Your Air Filter',
    summary: 'That $20 filter change you skip today could lead to a $2,000 repair tomorrow. Here\'s why regular maintenance pays off.',
    readTime: '4 min read',
  },
  {
    title: 'Seasonal HVAC Maintenance Checklist',
    summary: 'Spring, summer, fall, winter — your HVAC needs change with the seasons. Keep your system running efficiently year-round.',
    readTime: '3 min read',
  },
]

export default function Education() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">HVAC Education &amp; Resources</h1>
          <p className="section-subheading">Learn how to keep your HVAC system running efficiently — and why regular filter changes matter more than you think.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <div key={article.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="text-brand-500 text-sm font-medium mb-2">{article.readTime}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{article.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{article.summary}</p>
                <button className="mt-4 text-brand-600 font-medium text-sm hover:text-brand-700 transition-colors">
                  Read More &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Stay informed, breathe easy</h2>
          <p className="mt-3 text-brand-100">Subscribe to our newsletter for HVAC tips, seasonal reminders, and exclusive offers.</p>
          <div className="mt-6 flex max-w-md mx-auto gap-3">
            <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 rounded-lg text-gray-900" />
            <button className="bg-white text-brand-700 font-semibold px-6 py-3 rounded-lg hover:bg-brand-50">Subscribe</button>
          </div>
        </div>
      </section>
    </>
  )
}