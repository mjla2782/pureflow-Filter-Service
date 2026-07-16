import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/education', label: 'Resources' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/agents', label: 'For Agents' },
]

export default function Header() {
  const location = useLocation()
  const { customer } = useAuth()

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="18" fill="#27704c"/>
              <path d="M10 18C10 13.6 13.6 10 18 10C22.4 10 26 13.6 26 18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M26 18C26 22.4 22.4 26 18 26C13.6 26 10 22.4 10 18" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M14 18L17 21L22 15" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>
              <span className="text-lg font-bold text-gray-900">Red River</span>
              <span className="text-xs block text-brand-600 font-medium leading-tight">Filters &amp; Co</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-brand-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link to="/zip-check" className="text-sm text-gray-500 hover:text-gray-700 hidden sm:block">
              Check ZIP
            </Link>
            {customer ? (
              <Link to="/dashboard" className="flex items-center gap-2 bg-brand-50 text-brand-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-brand-100 transition-colors">
                <span className="w-5 h-5 bg-brand-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  {customer.name.charAt(0)}
                </span>
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm text-gray-600 hover:text-gray-900 font-medium">Sign In</Link>
                <Link to="/signup" className="btn-primary text-sm px-4 py-2">Get Started</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}