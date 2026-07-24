import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck, Search, Star, ChevronLeft, ChevronRight,
  MapPin, CheckCircle, ArrowRight, Landmark,
  ClipboardCheck, CreditCard
} from 'lucide-react'
import { PROPERTIES, formatPrice } from '@/data/properties'

interface Props {
  onBookInspection: (property?: string) => void
}

const HERO_SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1639774275491-71d62502a4e0?w=1920&h=1080&fit=crop&auto=format',
    label: 'Abuja Cityscape',
  },
  {
    img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=1080&fit=crop&auto=format',
    label: 'Modern Home',
  },
  {
    img: 'https://images.unsplash.com/photo-1783260606355-753ae29e557f?w=1920&h=1080&fit=crop&auto=format',
    label: 'Aerial View',
  },
]

const WHY_US = [
  { icon: ShieldCheck, title: 'Verified Titles', desc: 'Every property is thoroughly vetted before listing — C of O, Deed of Assignment, and more.' },
  { icon: CheckCircle, title: 'Secure Transactions', desc: 'Your money is protected through documented processes with zero hidden charges.' },
  { icon: Search, title: 'Guided Site Inspections', desc: 'We walk every site with you personally — you never have to guess what you\'re buying.' },
  { icon: CreditCard, title: 'Flexible Payment Plans', desc: 'Outright discounts or spread over time — we fit investment plans to your reality.' },
]

const HOW_IT_WORKS = [
  { n: '01', icon: Search, title: 'Browse or Tell Us What You Need', desc: 'Filter our verified listings or send us your criteria — budget, location, type.' },
  { n: '02', icon: MapPin, title: 'Book a Guided Inspection', desc: 'We confirm a date, pick you up or meet you there, and walk the property together.' },
  { n: '03', icon: CreditCard, title: 'Choose Your Payment Plan', desc: 'Pay outright for up to 30% off, or spread payments over an agreed timeline.' },
  { n: '04', icon: ClipboardCheck, title: 'Complete Documentation', desc: 'We handle every document — survey, title transfer, and allocation — to the last signature.' },
]

const TESTIMONIALS = [
  {
    name: 'Adaeze Okonkwo', role: 'Land Buyer, Lokogoma', rating: 5,
    text: 'I bought my plot through Lillys Scout Realty and never had a moment of doubt. Chika personally walked the land with me, explained every document, and the process was smooth from inspection to allocation. Highly recommended.',
    img: 'https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Emeka Nwosu', role: 'House Buyer, Apo', rating: 5,
    text: 'I was skeptical after a bad experience elsewhere. But from the first call, Lillys Scout Realty was professional, transparent, and responsive. My duplex is exactly what was described — no surprises.',
    img: 'https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?w=80&h=80&fit=crop&auto=format',
  },
  {
    name: 'Blessing Eze', role: 'Diaspora Investor', rating: 5,
    text: 'Investing in Abuja from the UK felt risky until I found Lillys Scout Realty. They sent me video tours, verified the title before I wired a kobo, and kept me updated through every step. That\'s trust you can\'t fake.',
    img: 'https://images.unsplash.com/photo-1563132337-f159f484226c?w=80&h=80&fit=crop&auto=format',
  },
]

const LOCATIONS = ['Apo', 'Lokogoma', 'Karsana', 'Guzape', 'Kuje', 'Lugbe', 'Mpape', 'Pyakasa', 'Kubwa', 'Bwari']

export default function HomePage({ onBookInspection }: Props) {
  const [slide, setSlide] = useState(0)
  const [searchType, setSearchType] = useState('')
  const [searchLocation, setSearchLocation] = useState('')
  const [carouselIdx, setCarouselIdx] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000)
    return () => clearInterval(t)
  }, [])

  const featured = PROPERTIES.filter(p => p.status === 'available').slice(0, 4)
  const prev = () => setCarouselIdx(i => Math.max(0, i - 1))
  const next = () => setCarouselIdx(i => Math.min(featured.length - 2, i + 1))

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchType) params.set('type', searchType)
    if (searchLocation) params.set('location', searchLocation)
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === slide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={s.img} alt={s.label} className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(15,61,46,0.85) 0%, rgba(15,61,46,0.5) 60%, transparent 100%)' }} />
          </div>
        ))}

        {/* Slide dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`rounded-full transition-all ${i === slide ? 'w-8 h-2' : 'w-2 h-2'}`}
              style={{ background: i === slide ? '#C8A25C' : 'rgba(255,255,255,0.4)' }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6" style={{ background: 'rgba(200,162,92,0.2)', color: '#C8A25C', border: '1px solid rgba(200,162,92,0.3)' }}>
              <Landmark size={12} />
              Verified Property · Abuja, Nigeria
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6">
              Your Trusted Guide to Safe and Genuine Property Investments
            </h1>
            <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-xl">
              We do the scouting for you — so every property decision becomes a secure step toward a future you'll always be glad you invested in.
            </p>

            {/* Search Bar */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-2xl mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={searchType}
                  onChange={e => setSearchType(e.target.value)}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#0F3D2E] bg-white"
                >
                  <option value="">All Types</option>
                  <option value="land">Land</option>
                  <option value="house">House</option>
                </select>
                <select
                  value={searchLocation}
                  onChange={e => setSearchLocation(e.target.value)}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#0F3D2E] bg-white"
                >
                  <option value="">All Locations</option>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                <button
                  onClick={handleSearch}
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{ background: '#0F3D2E' }}
                >
                  <Search size={16} /> Search Properties
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onBookInspection()}
                className="px-7 py-3.5 rounded-xl text-sm font-semibold text-[#0F3D2E] transition-all hover:brightness-95"
                style={{ background: '#C8A25C' }}
              >
                Book an Inspection
              </button>
              <Link
                to="/properties"
                className="px-7 py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all hover:bg-white/10"
                style={{ border: '2px solid rgba(255,255,255,0.5)' }}
              >
                View Properties <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: '#0F3D2E' }}>
              Built on Trust, Backed by Proof
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group p-6 rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg" style={{ border: '1px solid rgba(15,61,46,0.08)', background: '#F8F7F4' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110" style={{ background: 'rgba(15,61,46,0.08)' }}>
                  <Icon size={22} color="#0F3D2E" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2" style={{ color: '#0F3D2E' }}>{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20" style={{ background: '#0F3D2E' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Process</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HOW_IT_WORKS.map(({ n, icon: Icon, title, desc }, i) => (
              <div key={n} className="relative">
                {i < 3 && <div className="hidden lg:block absolute top-8 left-full w-full h-px" style={{ background: 'rgba(200,162,92,0.3)', width: 'calc(100% - 2rem)', left: '60%' }} />}
                <div className="flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: 'rgba(200,162,92,0.15)', border: '1px solid rgba(200,162,92,0.25)' }}>
                      <Icon size={22} color="#C8A25C" />
                    </div>
                    <span className="text-4xl font-serif font-bold" style={{ color: 'rgba(200,162,92,0.25)' }}>{n}</span>
                  </div>
                  <h3 className="font-serif font-bold text-white text-lg mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#C8A25C' }}>Featured Listings</p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Properties Worth Knowing</h2>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={prev} disabled={carouselIdx === 0} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all disabled:opacity-30" style={{ borderColor: '#0F3D2E', color: '#0F3D2E' }}>
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} disabled={carouselIdx >= featured.length - 2} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all disabled:opacity-30" style={{ borderColor: '#0F3D2E', color: '#0F3D2E' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex gap-6 transition-transform duration-500"
              style={{ transform: `translateX(-${carouselIdx * (100 / 2 + 1.5)}%)` }}
            >
              {featured.map(p => (
                <div key={p.id} className="shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] group">
                  <Link to={`/properties/${p.id}`} className="block">
                    <div className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
                      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-3 left-3">
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            p.type === 'land' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {p.type === 'land' ? 'Land' : 'House'}
                          </span>
                        </div>
                        {p.discount && (
                          <div className="absolute top-3 right-3">
                            <span className="text-xs font-bold px-2 py-1 rounded-full bg-[#0F3D2E] text-white">
                              {p.discount}% OFF
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <p className="text-xs text-gray-400 flex items-center gap-1 mb-1"><MapPin size={11} />{p.location}</p>
                        <h3 className="font-serif font-bold text-gray-900 mb-2 leading-snug">{p.title}</h3>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold" style={{ color: '#0F3D2E' }}>{formatPrice(p.price)}</span>
                          <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{p.size}</span>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                          <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: 'rgba(15,61,46,0.08)', color: '#0F3D2E' }}>View Details →</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link to="/properties" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90" style={{ background: '#0F3D2E' }}>
              View All Properties <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20" style={{ background: '#F8F7F4' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: '#0F3D2E' }}>
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white rounded-2xl p-7 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#C8A25C" color="#C8A25C" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Coverage</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Locations We Cover</h2>
            <p className="text-gray-500 mt-3 text-sm">Verified properties across Abuja's most promising districts</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {LOCATIONS.map(loc => (
              <Link
                key={loc}
                to={`/properties?location=${loc}`}
                className="px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:text-white hover:shadow-md"
                style={{ background: '#F8F7F4', color: '#0F3D2E', border: '1px solid rgba(15,61,46,0.15)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#0F3D2E' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#F8F7F4'; (e.currentTarget as HTMLElement).style.color = '#0F3D2E' }}
              >
                <MapPin size={12} className="inline mr-1" />{loc}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20" style={{ background: '#0F3D2E' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Newsletter</p>
          <h2 className="text-3xl font-serif font-bold text-white mb-3">Get New Listings Before Everyone Else</h2>
          <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Early access to fresh listings, exclusive deals, and market insights — straight to your inbox.
          </p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 text-white font-medium">
              <CheckCircle size={20} color="#C8A25C" /> You're subscribed — check your inbox!
            </div>
          ) : (
            <form
              onSubmit={e => { e.preventDefault(); setSubscribed(true) }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                required type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 rounded-xl px-4 py-3.5 text-sm focus:outline-none bg-white text-gray-800"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-[#0F3D2E] transition-opacity hover:opacity-90 whitespace-nowrap"
                style={{ background: '#C8A25C' }}
              >
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
