import { Link, useLocation } from 'react-router-dom'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import logoImg from '@/imports/WhatsApp_Image_2026-07-12_at_08.30.52-removebg-preview.png'

export default function Footer() {
  const location = useLocation()
  if (location.pathname.startsWith('/admin')) return null


  return (
    <footer style={{ background: '#0F3D2E' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img src={logoImg} alt="Lillys Scout Realty" className="h-16 w-auto object-contain mb-4" />
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Your trusted guide to safe and genuine property investments across Abuja, Nigeria.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ background: 'rgba(200,162,92,0.15)', color: '#C8A25C' }}
              >
                <span className="text-xs font-bold">f</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                style={{ background: 'rgba(200,162,92,0.15)', color: '#C8A25C' }}
              >
                <span className="text-xs font-bold">ig</span>
              </a>
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:opacity-80 text-xs font-bold"
                style={{ background: 'rgba(200,162,92,0.15)', color: '#C8A25C' }}
              >
                TK
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8A25C' }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/properties', label: 'Properties' },
                { to: '/pricing', label: 'Pricing & Packages' },
                { to: '/contact', label: 'Contact Us' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-[#C8A25C]" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8A25C' }}>
              Resources
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/resources', label: 'Buying Guides' },
                { to: '/comparison', label: 'Comparison Tool' },
                { to: '/glossary', label: 'Real Estate Glossary' },
                { to: '/privacy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms & Conditions' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm transition-colors hover:text-[#C8A25C]" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8A25C' }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={15} style={{ color: '#C8A25C', marginTop: 2, flexShrink: 0 }} />
                <a href="tel:+2347067318141" className="text-sm hover:text-[#C8A25C] transition-colors" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  +234 706 731 8141
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} style={{ color: '#C8A25C', marginTop: 2, flexShrink: 0 }} />
                <a href="mailto:lillyintegratedservices35@gmail.com" className="text-sm break-all hover:text-[#C8A25C] transition-colors" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  lillyintegratedservices35@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={15} style={{ color: '#C8A25C', marginTop: 2, flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Mon – Sat: 9:00 AM – 6:00 PM
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} style={{ color: '#C8A25C', marginTop: 2, flexShrink: 0 }} />
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Abuja, FCT, Nigeria
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            © {new Date().getFullYear()} Lillys Scout Realty Ltd. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Abuja, FCT, Nigeria · RC: [Registration Pending]
          </p>
        </div>
      </div>
    </footer>
  )
}
