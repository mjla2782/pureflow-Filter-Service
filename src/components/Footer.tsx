import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <svg width="28" height="28" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="18" fill="#56a67b"/>
                <path d="M10 18C10 13.6 13.6 10 18 10C22.4 10 26 13.6 26 18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M26 18C26 22.4 22.4 26 18 26C13.6 26 10 22.4 10 18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M14 18L17 21L22 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-lg font-bold text-white">Red River Filters &amp; Co</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              Never think about your HVAC filters again. We deliver premium filters and include a pro inspection with every visit — keeping your home comfortable and your system healthy.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Get a Quote</Link></li>
              <li><Link to="/agents" className="hover:text-white transition-colors">Partner with Us</Link></li>
              <li><span className="text-gray-400">(555) 123-4567</span></li>
              <li><span className="text-gray-400">hello@redriverfilters.com</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-sm text-center text-gray-500">
          &copy; {new Date().getFullYear()} Red River Filters &amp; Co. All rights reserved. Licensed &amp; insured.
        </div>
      </div>
    </footer>
  )
}