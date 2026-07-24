import { useState, useEffect, useCallback } from 'react'
import { X, Calendar, Clock, MessageCircle, CheckCircle } from 'lucide-react'

interface Props {
  isOpen: boolean
  onClose: () => void
  prefilledProperty?: string
}

const PROPERTIES_LIST = [
  'Premium Land — Lokogoma District',
  'Executive Duplex — Apo District',
  'Choice Land — Karsana Estate',
  'Modern Terrace — Lokogoma Phase 3',
  'Innovation City Plot — Apo',
  'Luxury Bungalow — Guzape District',
  'Other / Not Sure Yet',
]

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
]

export default function BookInspectionModal({ isOpen, onClose, prefilledProperty }: Props) {
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    property: prefilledProperty || '',
    date: '', time: '', notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (prefilledProperty) setForm(f => ({ ...f, property: prefilledProperty }))
  }, [prefilledProperty])

  const close = useCallback(() => {
    setSubmitted(false)
    setForm({ name: '', phone: '', email: '', property: prefilledProperty || '', date: '', time: '', notes: '' })
    onClose()
  }, [onClose, prefilledProperty])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    if (isOpen) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, close])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const whatsappMsg = encodeURIComponent("Hi Lillys Scout Realty, I'd like to book a site inspection.")

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 modal-bg"
      style={{ background: 'rgba(15,61,46,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div
        className="bg-white w-full md:max-w-lg md:rounded-2xl overflow-hidden shadow-2xl slide-up md:animate-none"
        style={{ maxHeight: '95vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-100" style={{ background: '#0F3D2E' }}>
          <div>
            <h2 className="text-xl font-serif font-bold text-white">Book a Site Inspection</h2>
            <p className="text-sm mt-1" style={{ color: '#C8A25C' }}>
              Fill in your details and we'll confirm a time that works for you.
            </p>
          </div>
          <button onClick={close} className="text-white/70 hover:text-white transition-colors ml-4 mt-1">
            <X size={22} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          {submitted ? (
            <div className="flex flex-col items-center justify-center p-10 text-center gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#0F3D2E20' }}>
                <CheckCircle size={36} color="#0F3D2E" />
              </div>
              <h3 className="text-xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Booking Received!</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
                Your inspection request has been received. Our team will reach out within 24 hours to confirm your visit.
              </p>
              <button
                onClick={close}
                className="mt-2 px-8 py-3 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: '#0F3D2E' }}
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
                    style={{ '--tw-ring-color': '#0F3D2E' } as React.CSSProperties}
                    placeholder="Chika Roberts"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone Number *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none"
                    placeholder="+234 706 731 8141"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Address *</label>
                <input
                  required type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none"
                  placeholder="you@email.com"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Property of Interest *</label>
                <select
                  required
                  value={form.property}
                  onChange={e => setForm(f => ({ ...f, property: e.target.value }))}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none bg-white"
                >
                  <option value="">Select a property…</option>
                  {PROPERTIES_LIST.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <Calendar size={12} /> Preferred Date *
                  </label>
                  <input
                    required type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={form.date}
                    onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <Clock size={12} /> Preferred Time *
                  </label>
                  <select
                    required
                    value={form.time}
                    onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none bg-white"
                  >
                    <option value="">Select time…</option>
                    {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Notes (Optional)</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  rows={3}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none resize-none"
                  placeholder="Any specific questions or requests…"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: '#0F3D2E' }}
                >
                  Confirm Booking
                </button>
                <a
                  href={`https://wa.me/2347067318141?text=${whatsappMsg}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 border-2 transition-all hover:bg-green-50"
                  style={{ borderColor: '#25D366', color: '#25D366' }}
                >
                  <MessageCircle size={16} />
                  Continue on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
