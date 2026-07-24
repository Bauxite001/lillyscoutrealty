import { useState } from 'react'
import { Phone, Mail, Clock, MapPin, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react'

interface Props { onBookInspection: () => void }

const PROPERTY_OPTIONS = [
  'Land — Lokogoma', 'Land — Karsana', 'Land — Apo',
  'House — Duplex', 'House — Terrace', 'House — Bungalow',
  'Investment Package', 'General Enquiry',
]

export default function ContactPage({ onBookInspection }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', property: '', message: '' })
  const [sent, setSent] = useState(false)

  const waMsg = encodeURIComponent("Hi Lillys Scout Realty, I'd like to speak with an agent about your available properties.")

  return (
    <div>
      {/* Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1540302819037-abacaf0f1e1e?w=1920&h=700&fit=crop&auto=format"
          alt="Contact us hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.92) 0%, rgba(15,61,46,0.75) 100%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Contact Us</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-3">
            Let's Find Your Next Investment
          </h1>
          <p className="text-white/70">
            Have a question about a listing, or ready to book an inspection? Reach us directly — we respond fast.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-serif font-bold mb-6" style={{ color: '#0F3D2E' }}>Get in Touch</h2>
              <div className="space-y-5">
                <a href="tel:+2347067318141" className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#0F3D2E]" style={{ background: 'rgba(15,61,46,0.08)' }}>
                    <Phone size={18} color="#0F3D2E" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Call / WhatsApp</p>
                    <p className="text-sm font-semibold text-gray-800">+234 706 731 8141</p>
                  </div>
                </a>
                <a href="mailto:lillyintegratedservices35@gmail.com" className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(15,61,46,0.08)' }}>
                    <Mail size={18} color="#0F3D2E" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Email</p>
                    <p className="text-sm font-semibold text-gray-800 break-all">lillyintegratedservices35@gmail.com</p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(15,61,46,0.08)' }}>
                    <Clock size={18} color="#0F3D2E" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Office Hours</p>
                    <p className="text-sm font-semibold text-gray-800">Monday – Saturday</p>
                    <p className="text-sm text-gray-500">9:00 AM – 6:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(15,61,46,0.08)' }}>
                    <MapPin size={18} color="#0F3D2E" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">Office Location</p>
                    <p className="text-sm font-semibold text-gray-800">Abuja, FCT, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3">
              <button
                onClick={onBookInspection}
                className="py-3.5 rounded-xl text-sm font-semibold text-[#0F3D2E] flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{ background: '#C8A25C' }}
              >
                Book an Inspection <ArrowRight size={16} />
              </button>
              <a
                href={`https://wa.me/2347067318141?text=${waMsg}`}
                target="_blank" rel="noopener noreferrer"
                className="py-3.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 border-2 transition-all hover:bg-green-50"
                style={{ borderColor: '#25D366', color: '#25D366' }}
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
              <div className="h-44 bg-gray-100 flex items-center justify-center relative">
                <img
                  src="https://images.unsplash.com/photo-1639774274707-09c80b4f53e3?w=600&h=300&fit=crop&auto=format"
                  alt="Abuja map area"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 rounded-xl px-4 py-2 text-sm font-semibold" style={{ color: '#0F3D2E' }}>
                    📍 Abuja, FCT, Nigeria
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#dcfce7' }}>
                    <CheckCircle size={32} color="#166534" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-sm">
                    Thank you for reaching out. Our team will respond within 24 hours. For faster response, chat with us on WhatsApp.
                  </p>
                  <a
                    href={`https://wa.me/2347067318141?text=${waMsg}`}
                    target="_blank" rel="noopener noreferrer"
                    className="mt-2 px-6 py-3 rounded-xl text-white text-sm font-semibold flex items-center gap-2"
                    style={{ background: '#25D366' }}
                  >
                    <MessageCircle size={16} /> Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-serif font-bold mb-6" style={{ color: '#0F3D2E' }}>Send Us a Message</h2>
                  <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Full Name *</label>
                        <input
                          required value={form.name}
                          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                          placeholder="Chika Roberts"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Email Address *</label>
                        <input
                          required type="email" value={form.email}
                          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                          placeholder="you@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Phone Number *</label>
                        <input
                          required value={form.phone}
                          onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                          placeholder="+234 706 731 8141"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Property of Interest</label>
                        <select
                          value={form.property}
                          onChange={e => setForm(f => ({ ...f, property: e.target.value }))}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none bg-white"
                        >
                          <option value="">Select…</option>
                          {PROPERTY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Message *</label>
                      <textarea
                        required rows={5} value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none resize-none"
                        placeholder="Tell us what you're looking for, your budget, timeline, or any questions you have…"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl text-white text-sm font-bold transition-opacity hover:opacity-90"
                      style={{ background: '#0F3D2E' }}
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
