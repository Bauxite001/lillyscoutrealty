import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import logoImg from '@/imports/WhatsApp_Image_2026-07-12_at_08.30.52-removebg-preview.png'

interface Props {
  onBookInspection: () => void
}

export default function Navbar({ onBookInspection }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [propertiesOpen, setPropertiesOpen] = useState(false)
  const location = useLocation()

  if (location.pathname.startsWith('/admin')) return null

  const navLink = "text-sm font-medium transition-colors hover:text-[#C8A25C]"
  const activeClass = "text-[#C8A25C]"

  return (
    <header className="sticky top-0 z-40 w-full" style={{ background: '#0F3D2E', boxShadow: '0 2px 20px rgba(15,61,46,0.3)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logoImg} alt="Lillys Scout Realty Ltd" className="h-10 md:h-14 w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <NavLink to="/" end className={({ isActive }) => `${navLink} ${isActive ? activeClass : 'text-white/90'}`}>
              Home
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `${navLink} ${isActive ? activeClass : 'text-white/90'}`}>
              About Us
            </NavLink>

            {/* Properties Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPropertiesOpen(true)}
              onMouseLeave={() => setPropertiesOpen(false)}
            >
              <NavLink
                to="/properties"
                className={({ isActive }) => `${navLink} flex items-center gap-1 ${isActive ? activeClass : 'text-white/90'}`}
              >
                Properties <ChevronDown size={14} className={`transition-transform ${propertiesOpen ? 'rotate-180' : ''}`} />
              </NavLink>
              {propertiesOpen && (
                <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl py-2 border border-gray-100">
                  <Link to="/properties?type=land" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#0F3D2E] hover:text-white transition-colors">
                    Land
                  </Link>
                  <Link to="/properties?type=house" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#0F3D2E] hover:text-white transition-colors">
                    Houses
                  </Link>
                  <div className="px-4 py-2.5 text-sm text-gray-400 flex items-center justify-between">
                    Rentals
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">Coming Soon</span>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/pricing" className={({ isActive }) => `${navLink} ${isActive ? activeClass : 'text-white/90'}`}>
              Pricing & Packages
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `${navLink} ${isActive ? activeClass : 'text-white/90'}`}>
              Contact Us
            </NavLink>
            <NavLink to="/admin/login" className={({ isActive }) => `${navLink} ${isActive ? activeClass : 'text-white/90'}`}>
              Admin
            </NavLink>
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onBookInspection}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-[#0F3D2E] transition-all hover:brightness-90"
              style={{ background: '#C8A25C' }}
            >
              Book Inspection
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-white/90 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10" style={{ background: '#0a2a1f' }}>
          <nav className="flex flex-col px-4 py-4 gap-1">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/about', label: 'About Us' },
              { to: '/properties', label: 'Properties' },
              { to: '/properties?type=land', label: '  → Land' },
              { to: '/properties?type=house', label: '  → Houses' },
              { to: '/pricing', label: 'Pricing & Packages' },
              { to: '/contact', label: 'Contact Us' },
              { to: '/admin/login', label: 'Admin' },
            ].map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-sm font-medium transition-colors ${isActive ? 'text-[#C8A25C] bg-white/5' : 'text-white/80 hover:text-white hover:bg-white/5'}`
                }
              >
                {label}
              </NavLink>
            ))}
            <button
              onClick={() => { setMobileOpen(false); onBookInspection() }}
              className="mt-2 px-5 py-3 rounded-lg text-sm font-semibold text-[#0F3D2E] w-full"
              style={{ background: '#C8A25C' }}
            >
              Book Inspection
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
