import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MapPin, CheckCircle, MessageCircle, ChevronLeft, ChevronRight, X, CreditCard } from 'lucide-react'
import { PROPERTIES, formatFullPrice, formatPrice } from '@/data/properties'

interface Props { onBookInspection: (property?: string) => void }

export default function PropertyDetailPage({ onBookInspection }: Props) {
  const { id } = useParams()
  const property = PROPERTIES.find(p => p.id === id)
  const [imgIdx, setImgIdx] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [paySuccess, setPaySuccess] = useState(false)
  const [payOpen, setPayOpen] = useState(false)
  const [payForm, setPayForm] = useState({ name: '', email: '', phone: '', plan: 'full' })

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Property not found</p>
        <Link to="/properties" className="text-sm text-gray-500 underline">Back to Properties</Link>
      </div>
    )
  }

  const images = [property.image,
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1721815693498-cc28507c0ba2?w=800&h=600&fit=crop&auto=format',
  ]

  const related = PROPERTIES.filter(p => p.id !== id && p.type === property.type).slice(0, 3)
  const waMsg = encodeURIComponent(`Hi Lillys Scout Realty, I'm interested in: ${property.title}`)

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Link to="/" className="hover:text-[#0F3D2E]">Home</Link>
          <span>/</span>
          <Link to="/properties" className="hover:text-[#0F3D2E]">Properties</Link>
          <span>/</span>
          <span className="text-gray-600 line-clamp-1">{property.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 mb-3 cursor-zoom-in" onClick={() => setLightbox(true)}>
              <img src={images[imgIdx]} alt={property.title} className="w-full h-full object-cover" />
              <button onClick={e => { e.stopPropagation(); setImgIdx(i => Math.max(0, i - 1)) }} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white">
                <ChevronLeft size={18} />
              </button>
              <button onClick={e => { e.stopPropagation(); setImgIdx(i => Math.min(images.length - 1, i + 1)) }} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow hover:bg-white">
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="flex gap-3 mb-8">
              {images.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className={`w-20 h-14 rounded-xl overflow-hidden border-2 transition-all ${i === imgIdx ? 'border-[#0F3D2E]' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Overview */}
            <section className="mb-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full capitalize" style={{ background: property.type === 'land' ? '#fef3c7' : '#dbeafe', color: property.type === 'land' ? '#92400e' : '#1e40af' }}>
                      {property.type}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full capitalize bg-green-100 text-green-800">
                      {property.status.replace('-', ' ')}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold" style={{ color: '#0F3D2E' }}>{property.title}</h1>
                  <p className="flex items-center gap-1 text-gray-500 text-sm mt-1"><MapPin size={14} />{property.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold" style={{ color: '#0F3D2E' }}>{formatFullPrice(property.price)}</div>
                  <div className="text-sm text-gray-400">{property.size}</div>
                </div>
              </div>

              {property.discount && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4" style={{ background: 'rgba(200,162,92,0.15)', border: '1px solid rgba(200,162,92,0.3)' }}>
                  <span className="text-sm font-semibold" style={{ color: '#0F3D2E' }}>
                    💰 Save up to {property.discount}% with outright payment
                  </span>
                </div>
              )}

              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </section>

            {/* Specifications */}
            {property.specs && (
              <section className="mb-8">
                <h2 className="text-xl font-serif font-bold mb-4" style={{ color: '#0F3D2E' }}>Specifications</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Object.entries(property.specs).map(([k, v]) => (
                    <div key={k} className="p-3 rounded-xl" style={{ background: '#F8F7F4', border: '1px solid rgba(15,61,46,0.06)' }}>
                      <div className="text-xs text-gray-400 mb-1">{k}</div>
                      <div className="text-sm font-semibold text-gray-800">{v}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Amenities for houses */}
            {property.amenities && (
              <section className="mb-8">
                <h2 className="text-xl font-serif font-bold mb-4" style={{ color: '#0F3D2E' }}>Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {property.amenities.map(a => (
                    <div key={a} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} color="#0F3D2E" /> {a}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Payment Plan */}
            {property.paymentPlan && (
              <section className="mb-8">
                <h2 className="text-xl font-serif font-bold mb-4" style={{ color: '#0F3D2E' }}>Payment Plan</h2>
                <div className="rounded-2xl overflow-hidden border border-gray-100">
                  <table className="w-full text-sm">
                    <thead style={{ background: '#0F3D2E' }}>
                      <tr>
                        <th className="text-left text-xs font-semibold text-white/70 uppercase tracking-wider px-4 py-3">Item</th>
                        <th className="text-right text-xs font-semibold text-white/70 uppercase tracking-wider px-4 py-3">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      <tr>
                        <td className="px-4 py-3 text-gray-700">Initial Deposit</td>
                        <td className="px-4 py-3 text-right font-semibold" style={{ color: '#0F3D2E' }}>{formatFullPrice(property.paymentPlan.deposit)}</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-700">Monthly Instalment</td>
                        <td className="px-4 py-3 text-right font-semibold" style={{ color: '#0F3D2E' }}>{formatFullPrice(property.paymentPlan.monthly)}/mo</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-gray-700">Duration</td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-700">{property.paymentPlan.months} months</td>
                      </tr>
                      <tr style={{ background: '#F8F7F4' }}>
                        <td className="px-4 py-3 font-semibold" style={{ color: '#0F3D2E' }}>Total Property Price</td>
                        <td className="px-4 py-3 text-right font-bold" style={{ color: '#0F3D2E' }}>{formatFullPrice(property.price)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-3">
              <button
                onClick={() => setPayOpen(true)}
                className="w-full py-4 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                style={{ background: '#0F3D2E' }}
              >
                Reserve This Property
              </button>
              <button
                onClick={() => onBookInspection(property.title)}
                className="w-full py-4 rounded-xl text-sm font-bold transition-opacity hover:opacity-90"
                style={{ background: '#C8A25C', color: '#0F3D2E' }}
              >
                Book an Inspection
              </button>
              <a
                href={`https://wa.me/2347067318141?text=${waMsg}`}
                target="_blank" rel="noopener noreferrer"
                className="w-full py-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border-2 transition-all hover:bg-green-50"
                style={{ borderColor: '#25D366', color: '#25D366' }}
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>

              {/* Property Quick Stats */}
              <div className="bg-white rounded-2xl p-5 shadow-sm mt-4" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                <h3 className="font-serif font-bold text-lg mb-4" style={{ color: '#0F3D2E' }}>Property Summary</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between"><dt className="text-gray-500">Price</dt><dd className="font-semibold" style={{ color: '#0F3D2E' }}>{formatPrice(property.price)}</dd></div>
                  <div className="flex justify-between"><dt className="text-gray-500">Size</dt><dd className="font-semibold text-gray-800">{property.size}</dd></div>
                  <div className="flex justify-between"><dt className="text-gray-500">Location</dt><dd className="font-semibold text-gray-800">{property.location}</dd></div>
                  <div className="flex justify-between"><dt className="text-gray-500">Type</dt><dd className="font-semibold text-gray-800 capitalize">{property.type}</dd></div>
                  {property.discount && <div className="flex justify-between"><dt className="text-gray-500">Discount</dt><dd className="font-bold text-green-700">Save {property.discount}%</dd></div>}
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Related Listings */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-serif font-bold mb-8" style={{ color: '#0F3D2E' }}>Similar Properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map(p => (
                <Link key={p.id} to={`/properties/${p.id}`} className="block group">
                  <div className="rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                    <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-xs text-gray-400 flex items-center gap-1 mb-1"><MapPin size={11} />{p.location}</p>
                      <h3 className="font-serif font-semibold text-gray-900 text-sm mb-2 line-clamp-2">{p.title}</h3>
                      <span className="font-bold" style={{ color: '#0F3D2E' }}>{formatPrice(p.price)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(false)}>
          <button className="absolute top-4 right-4 text-white/70 hover:text-white"><X size={28} /></button>
          <img src={images[imgIdx]} alt={property.title} className="max-w-full max-h-full object-contain rounded-xl" />
        </div>
      )}

      {/* Payment Modal */}
      {payOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-bg" style={{ background: 'rgba(15,61,46,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'rgba(15,61,46,0.1)' }}>
              <div>
                <h2 className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Reserve This Property</h2>
                <p className="text-xs text-gray-400 mt-0.5">{property.title}</p>
              </div>
              <button onClick={() => { setPayOpen(false); setPaySuccess(false) }} className="text-gray-400 hover:text-gray-700"><X size={22} /></button>
            </div>
            <div className="p-6">
              {paySuccess ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#dcfce7' }}>
                    <CheckCircle size={32} color="#166534" />
                  </div>
                  <h3 className="font-serif font-bold text-xl mb-2 text-gray-900">Payment Successful</h3>
                  <p className="text-gray-500 text-sm mb-6">Our team will contact you within 24 hours to complete your documentation.</p>
                  <a
                    href={`https://wa.me/2347067318141?text=${encodeURIComponent('Hi Lillys Scout Realty, I just completed payment for ' + property.title)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold"
                    style={{ background: '#25D366' }}
                  >
                    <MessageCircle size={16} /> Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setPaySuccess(true) }} className="space-y-4">
                  <input required placeholder="Full Name" value={payForm.name} onChange={e => setPayForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <input required type="email" placeholder="Email Address" value={payForm.email} onChange={e => setPayForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <input required placeholder="Phone Number" value={payForm.phone} onChange={e => setPayForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  <select value={payForm.plan} onChange={e => setPayForm(f => ({ ...f, plan: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none bg-white">
                    <option value="full">Outright Payment — {property.discount ? `Save ${property.discount}%` : 'Full price'}</option>
                    {property.paymentPlan && <option value="installment">Installment Plan — {formatFullPrice(property.paymentPlan.deposit)} deposit</option>}
                  </select>
                  <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: '#F8F7F4' }}>
                    <span className="text-sm text-gray-500">Amount</span>
                    <span className="font-bold" style={{ color: '#0F3D2E' }}>
                      {payForm.plan === 'installment' && property.paymentPlan
                        ? formatFullPrice(property.paymentPlan.deposit)
                        : formatFullPrice(property.price)}
                    </span>
                  </div>
                  <button type="submit" className="w-full py-4 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2" style={{ background: '#0F3D2E' }}>
                    <CreditCard size={16} /> Pay via Paystack
                  </button>
                  <p className="text-xs text-center text-gray-400">Secured by Paystack · SSL Encrypted</p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
