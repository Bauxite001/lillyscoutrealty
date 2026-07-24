import { MessageCircle, ArrowRight } from 'lucide-react'

interface Props { onBookInspection: () => void }

const LAND_PRICES = [
  { size: '170sqm', price: '₦10,000,000' },
  { size: '250sqm', price: '₦15,000,000' },
  { size: '450sqm', price: '₦26,000,000' },
  { size: '600sqm', price: '₦35,000,000' },
  { size: '800sqm', price: '₦50,000,000' },
  { size: '1,200sqm', price: '₦70,000,000' },
  { size: '10,000sqm', price: '₦350,000,000' },
]

const ESTATE_PRICES = [
  { size: '250sqm', price: '₦30,000,000' },
  { size: '350sqm', price: '₦42,000,000' },
  { size: '500sqm', price: '₦60,000,000' },
  { size: '1,000sqm', price: '₦120,000,000' },
]

const HOUSE_PACKAGES = [
  {
    type: 'Bungalow',
    desc: 'Single-storey home ideal for family living and ground-floor accessibility.',
    from: '₦35,000,000',
    features: ['3–5 Bedrooms', 'Open Plan', 'BQ Option', 'Private Compound'],
    color: '#dbeafe',
    textColor: '#1e40af',
  },
  {
    type: 'Terrace',
    desc: 'Modern row-house design in gated estate environments across Abuja.',
    from: '₦45,000,000',
    features: ['3–4 Bedrooms', 'Estate Security', 'Fitted Kitchen', 'POP Ceiling'],
    color: '#dcfce7',
    textColor: '#166534',
    highlight: true,
  },
  {
    type: 'Duplex',
    desc: 'Two-storey executive home with generous living space and premium finishes.',
    from: '₦65,000,000',
    features: ['4–5 Bedrooms', 'BQ', 'Parking Bay', 'Fitted Wardrobes'],
    color: '#fef9c3',
    textColor: '#854d0e',
  },
]

export default function PricingPage({ onBookInspection }: Props) {
  const waMsg = encodeURIComponent("Hi Lillys Scout Realty, I'd like to discuss pricing and packages.")

  return (
    <div>
      {/* Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/flagged/photo-1558954157-aa76c0d246c6?w=1920&h=700&fit=crop&auto=format"
          alt="Pricing hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(15,61,46,0.88)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Pricing & Packages</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Investment Options for Every Goal
          </h1>
          <p className="text-white/70">
            Whether you're securing land for the future or a home to move into today, there's a package built for you.
          </p>
        </div>
      </section>

      {/* Discount Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3 px-6 py-4 rounded-2xl" style={{ background: 'rgba(200,162,92,0.15)', border: '1px solid rgba(200,162,92,0.4)' }}>
          <span className="text-2xl">🎉</span>
          <p className="text-sm font-semibold" style={{ color: '#0F3D2E' }}>
            NOTE: Get up to <strong>30% discount</strong> on outright payment across all land and house packages.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {/* Land Pricing */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Land Pricing</h2>
            <p className="text-gray-500 text-sm mt-1">Open land available across verified Abuja locations</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
            <table className="w-full text-sm">
              <thead style={{ background: '#0F3D2E' }}>
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Plot Size</th>
                  <th className="text-right px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Price</th>
                  <th className="text-right px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider hidden sm:table-cell">Outright (–30%)</th>
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {LAND_PRICES.map(({ size, price }) => {
                  const raw = Number(price.replace(/[₦,]/g, ''))
                  const discounted = `₦${Math.floor(raw * 0.7).toLocaleString('en-NG')}`
                  return (
                    <tr key={size} className="hover:bg-[#F8F7F4] transition-colors">
                      <td className="px-5 py-4 font-semibold" style={{ color: '#0F3D2E' }}>{size}</td>
                      <td className="px-5 py-4 text-right text-gray-700 font-medium">{price}</td>
                      <td className="px-5 py-4 text-right hidden sm:table-cell">
                        <span className="text-green-700 font-semibold">{discounted}</span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={onBookInspection}
                          className="text-xs font-semibold px-4 py-2 rounded-lg transition-opacity hover:opacity-80 whitespace-nowrap"
                          style={{ background: 'rgba(15,61,46,0.08)', color: '#0F3D2E' }}
                        >
                          Enquire
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Estate Pricing */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Estate Plot Pricing</h2>
            <p className="text-gray-500 text-sm mt-1">Innovation City / Apo style — premium gated estate plots</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
            <table className="w-full text-sm">
              <thead style={{ background: '#174d3a' }}>
                <tr>
                  <th className="text-left px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Plot Size</th>
                  <th className="text-right px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider">Price</th>
                  <th className="text-right px-5 py-4 text-xs font-semibold text-white/70 uppercase tracking-wider hidden sm:table-cell">Outright (–30%)</th>
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {ESTATE_PRICES.map(({ size, price }) => {
                  const raw = Number(price.replace(/[₦,]/g, ''))
                  const discounted = `₦${Math.floor(raw * 0.7).toLocaleString('en-NG')}`
                  return (
                    <tr key={size} className="hover:bg-[#F8F7F4] transition-colors">
                      <td className="px-5 py-4 font-semibold" style={{ color: '#0F3D2E' }}>{size}</td>
                      <td className="px-5 py-4 text-right text-gray-700 font-medium">{price}</td>
                      <td className="px-5 py-4 text-right hidden sm:table-cell">
                        <span className="text-green-700 font-semibold">{discounted}</span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button onClick={onBookInspection} className="text-xs font-semibold px-4 py-2 rounded-lg hover:opacity-80 whitespace-nowrap" style={{ background: 'rgba(15,61,46,0.08)', color: '#0F3D2E' }}>Enquire</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* House Packages */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold" style={{ color: '#0F3D2E' }}>House Packages</h2>
            <p className="text-gray-500 text-sm mt-1">Premium homes — starting prices listed. Contact us for current availability.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOUSE_PACKAGES.map(p => (
              <div
                key={p.type}
                className={`rounded-2xl overflow-hidden shadow-sm transition-transform hover:-translate-y-1 ${p.highlight ? 'ring-2 ring-[#0F3D2E]' : ''}`}
                style={{ border: '1px solid rgba(15,61,46,0.08)' }}
              >
                {p.highlight && (
                  <div className="py-2 text-center text-xs font-bold text-white tracking-wider uppercase" style={{ background: '#0F3D2E' }}>
                    Most Popular
                  </div>
                )}
                <div className="p-6 bg-white">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3" style={{ background: p.color, color: p.textColor }}>
                    {p.type}
                  </span>
                  <h3 className="text-xl font-serif font-bold mb-2" style={{ color: '#0F3D2E' }}>{p.type}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{p.desc}</p>
                  <div className="mb-5">
                    <span className="text-sm text-gray-400">Starting from</span>
                    <div className="text-2xl font-bold mt-1" style={{ color: '#0F3D2E' }}>{p.from}</div>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {p.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C8A25C' }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={onBookInspection}
                    className="w-full py-3 rounded-xl text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: p.highlight ? '#0F3D2E' : '#F8F7F4', color: p.highlight ? 'white' : '#0F3D2E', border: p.highlight ? 'none' : '1px solid rgba(15,61,46,0.15)' }}
                  >
                    Book an Inspection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Plans Explained */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl" style={{ background: '#0F3D2E' }}>
              <h3 className="text-xl font-serif font-bold text-white mb-3">Outright Payment</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)' }} className="text-sm leading-relaxed">
                Pay in full and save <strong className="text-[#C8A25C]">up to 30%</strong> off the listed price. Fastest route to full ownership with immediate title processing.
              </p>
            </div>
            <div className="p-8 rounded-2xl" style={{ background: '#F8F7F4', border: '1px solid rgba(15,61,46,0.08)' }}>
              <h3 className="text-xl font-serif font-bold mb-3" style={{ color: '#0F3D2E' }}>Installment Plan</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Spread your payment over an agreed timeline with no hidden charges. Start with a deposit and complete over 6–24 months — with title secured at completion.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 rounded-2xl" style={{ background: '#F8F7F4', border: '1px solid rgba(15,61,46,0.08)' }}>
          <h2 className="text-2xl font-serif font-bold mb-2" style={{ color: '#0F3D2E' }}>
            Not Sure Which Package Fits You?
          </h2>
          <p className="text-gray-500 text-sm mb-8">Let's talk it through — no pressure, just clarity.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={onBookInspection} className="px-7 py-3.5 rounded-xl text-sm font-semibold text-[#0F3D2E] flex items-center gap-2 transition-opacity hover:opacity-90" style={{ background: '#C8A25C' }}>
              Book an Inspection <ArrowRight size={16} />
            </button>
            <a href={`https://wa.me/2347067318141?text=${waMsg}`} target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 border-2 transition-all hover:bg-green-50" style={{ borderColor: '#25D366', color: '#25D366' }}>
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
