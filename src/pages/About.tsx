import { ShieldCheck, Eye, Handshake, ArrowRight } from 'lucide-react'
import founderImg from '@/imports/WhatsApp_Image_2026-07-13_at_14.31.48.jpeg'

interface Props { onBookInspection: () => void }

const VALUES = [
  { icon: ShieldCheck, title: 'Integrity', desc: 'We say what we do, and we do what we say — every transaction, every title, every time.' },
  { icon: Eye, title: 'Transparency', desc: 'Full cost breakdowns, zero hidden charges, clear documentation at every step of the journey.' },
  { icon: Handshake, title: 'Security', desc: 'We verify every title before listing, so you never invest in a dispute waiting to happen.' },
]

const MILESTONES = [
  { n: '180+', label: 'Properties Sold' },
  { n: '340+', label: 'Satisfied Clients' },
  { n: '12+', label: 'Locations Scouted' },
  { n: '5+', label: 'Years of Service' },
]

export default function AboutPage({ onBookInspection }: Props) {
  return (
    <div>
      {/* Page Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1537372023620-37161b1ad8ac?w=1920&h=800&fit=crop&auto=format"
          alt="Abuja properties"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.92) 0%, rgba(15,61,46,0.75) 60%, rgba(15,61,46,0.5) 100%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>About Us</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Scouting Every Property So You Don't Have To
          </h1>
          <p className="text-white/75 text-lg">
            Lillys Scout Realty Ltd was built because too many Nigerians were losing money to fake titles and disappearing agents.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Our Story</p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6" style={{ color: '#0F3D2E' }}>
                Built on a Simple Belief
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                Lillys Scout Realty Ltd was built on a simple belief: property investment shouldn't be a gamble. Too many people have lost money to fake titles, disappearing agents, and land disputes that could have been avoided with the right guidance.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5">
                Led by <strong style={{ color: '#0F3D2E' }}>Chika Lillian Roberts</strong>, we built this company to be that guide. We scout every location ourselves. We verify every title before it's listed. And we walk every client through the process personally — from the first inspection to the final documentation — so you invest with confidence, not fear.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, Lillys Scout Realty is the trusted name for Nigerians in Abuja and the diaspora who refuse to leave their biggest investment to chance.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={founderImg}
                  alt="Chika Lillian Roberts — Founder, Lillys Scout Realty"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
                <p className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Chika Lillian Roberts</p>
                <p className="text-sm text-gray-500">Founder & CEO</p>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl" style={{ background: 'rgba(200,162,92,0.15)', border: '2px solid rgba(200,162,92,0.3)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20" style={{ background: '#F8F7F4' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(15,61,46,0.08)' }}>
                <ShieldCheck size={20} color="#0F3D2E" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3" style={{ color: '#0F3D2E' }}>Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To make property investment safe, transparent, and accessible for every Nigerian, wherever they are in the world.
              </p>
            </div>
            <div className="rounded-2xl p-8" style={{ background: '#0F3D2E' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(200,162,92,0.2)' }}>
                <Eye size={20} color="#C8A25C" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3 text-white">Our Vision</h3>
              <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
                To become the most trusted name in property scouting and investment across Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>What We Stand For</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 rounded-2xl" style={{ background: '#F8F7F4', border: '1px solid rgba(15,61,46,0.06)' }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: 'rgba(15,61,46,0.08)' }}>
                  <Icon size={28} color="#0F3D2E" />
                </div>
                <h3 className="text-xl font-serif font-bold mb-2" style={{ color: '#0F3D2E' }}>{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20" style={{ background: '#0F3D2E' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Track Record</p>
            <h2 className="text-3xl font-serif font-bold text-white">Our Milestones</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {MILESTONES.map(({ n, label }) => (
              <div key={label} className="text-center">
                <div className="text-5xl font-serif font-bold mb-2" style={{ color: '#C8A25C' }}>{n}</div>
                <div className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4" style={{ color: '#0F3D2E' }}>
            Ready to See It for Yourself?
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Book an inspection and let us show you why our clients trust us with their biggest investment.
          </p>
          <button
            onClick={onBookInspection}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-[#0F3D2E] font-semibold transition-opacity hover:opacity-90"
            style={{ background: '#C8A25C' }}
          >
            Book an Inspection <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  )
}
