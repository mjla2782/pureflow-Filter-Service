const reviews = [
  {
    name: 'Maria G.',
    location: 'Haughton, LA',
    rating: 5,
    text: 'I\'ve been using PureFlow for 6 months and I love it. The technician who comes is always professional and takes the time to check my system. Last month he caught a small issue with my drain line that could have been a major problem. So worth it.',
  },
  {
    name: 'David L.',
    location: 'Bossier City, LA',
    rating: 5,
    text: 'Signed up after my realtor recommended them at closing. Best decision. I never think about filters anymore — they just show up, swap it out, and send me a report. My HVAC has never run better.',
  },
  {
    name: 'Sarah K.',
    location: 'Shreveport, LA',
    rating: 5,
    text: 'We have three units in our home and PureFlow handles all of them. The multi-unit pricing is very reasonable. The inspection reports give us peace of mind that everything is running properly.',
  },
  {
    name: 'Tom R.',
    location: 'Benton, LA',
    rating: 4,
    text: 'Great service. The online portal makes it easy to reschedule if I need to. Only wish they had more availability for add-on repairs, but for the filter service itself, it\'s excellent.',
  },
  {
    name: 'Jennifer P.',
    location: 'Minden, LA',
    rating: 5,
    text: 'My allergies have improved dramatically since switching to the MERV 13 filters with PureFlow. The technician explained the difference between filter grades and helped me choose the right one. Highly recommend.',
  },
  {
    name: 'Mark W.',
    location: 'Red Chute, LA',
    rating: 5,
    text: 'As someone who travels frequently for work, PureFlow is a lifesaver. I never have to worry about forgetting to change my filter. The auto-schedule just works, and the inspection reports give me confidence my system is fine while I\'m away.',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <>
      <section className="py-16 bg-gradient-to-br from-gray-50 to-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="section-heading">What Our Customers Say</h1>
          <p className="section-subheading">Don't take our word for it — hear from the homeowners who trust PureFlow.</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.name} className="bg-gray-50 rounded-2xl p-6">
                <StarRating rating={review.rating} />
                <p className="mt-4 text-gray-700 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="font-semibold text-gray-900">{review.name}</div>
                  <div className="text-sm text-gray-500">{review.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="section-heading">Ready to join them?</h2>
          <p className="section-subheading">Join hundreds of happy homeowners who never think about their HVAC filters anymore.</p>
          <a href="https://buy.stripe.com/bJecN5dUM4Lp7MT2Ry7Vm05" target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-block">Get Started Today &rarr;</a>
        </div>
      </section>
    </>
  )
}