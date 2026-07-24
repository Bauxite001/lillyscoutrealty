import { useState } from 'react'
import { X, MessageCircle } from 'lucide-react'
import { useLocation } from 'react-router-dom'

interface Props {
  onBookInspection: () => void
}

const WA_NUM = '2347067318141'
const wa = (msg: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`

const QUICK_REPLIES = [
  {
    label: 'I want to buy land',
    icon: '🌍',
    href: wa('Hi Lillys Scout Realty, I\'m interested in buying land. Please send me available listings and pricing.'),
  },
  {
    label: 'I want a house',
    icon: '🏡',
    href: wa('Hi Lillys Scout Realty, I\'m interested in buying a house. Please send me available listings and pricing.'),
  },
  {
    label: 'Book an inspection',
    icon: '📅',
    href: null, // Opens modal
  },
  {
    label: 'Speak to an agent',
    icon: '👤',
    href: wa('Hi Lillys Scout Realty, I\'d like to speak with an agent about your available properties.'),
  },
]

export default function WhatsAppWidget({ onBookInspection }: Props) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  if (location.pathname.startsWith('/admin')) return null


  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Quick reply panel */}
      {open && (
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-72" style={{ border: '1px solid rgba(15,61,46,0.1)' }}>
          {/* Panel header */}
          <div className="px-4 py-3 flex items-center justify-between" style={{ background: '#0F3D2E' }}>
            <div>
              <div className="text-white text-sm font-semibold">Lillys Scout Realty</div>
              <div className="text-xs flex items-center gap-1" style={{ color: '#C8A25C' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Online · Typically replies fast
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Greeting */}
          <div className="px-4 py-3" style={{ background: '#f0f4f0' }}>
            <div className="bg-white rounded-xl rounded-tl-none px-3 py-2 text-sm text-gray-700 shadow-sm inline-block">
              👋 Hello! How can we help you today?
            </div>
          </div>

          {/* Options */}
          <div className="p-3 flex flex-col gap-2">
            {QUICK_REPLIES.map((r) => (
              r.href ? (
                <a
                  key={r.label}
                  href={r.href}
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:scale-[1.01]"
                  style={{ background: '#F8F7F4', color: '#0F3D2E', border: '1px solid rgba(15,61,46,0.1)' }}
                >
                  <span>{r.icon}</span>
                  {r.label}
                </a>
              ) : (
                <button
                  key={r.label}
                  onClick={() => { setOpen(false); onBookInspection() }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:scale-[1.01] text-left w-full"
                  style={{ background: '#F8F7F4', color: '#0F3D2E', border: '1px solid rgba(15,61,46,0.1)' }}
                >
                  <span>{r.icon}</span>
                  {r.label}
                </button>
              )
            ))}
          </div>
        </div>
      )}

      {/* FAB button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="wa-pulse relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        style={{ background: '#25D366' }}
        aria-label="Chat on WhatsApp"
      >
        {open ? <X size={22} color="white" /> : <MessageCircle size={24} color="white" />}
      </button>
    </div>
  )
}
