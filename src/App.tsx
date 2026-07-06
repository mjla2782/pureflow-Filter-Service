import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import Pricing from './pages/Pricing'
import HowItWorks from './pages/HowItWorks'
import About from './pages/About'
import Contact from './pages/Contact'
import Agents from './pages/Agents'
import Education from './pages/Education'
import Reviews from './pages/Reviews'
import ZipCheck from './pages/ZipCheck'

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/education" element={<Education />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/zip-check" element={<ZipCheck />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}