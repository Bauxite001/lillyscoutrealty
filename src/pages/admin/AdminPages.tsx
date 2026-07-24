import { useState } from 'react'
import { Search, Plus, Edit2, Trash2, MessageCircle, CheckCircle, X, Calendar, UserPlus } from 'lucide-react'
import { PROPERTIES, formatPrice } from '@/data/properties'

// --- LISTINGS ---
export function AdminListings() {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const filtered = PROPERTIES.filter(p => {
    const q = search.toLowerCase()
    if (q && !p.title.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q)) return false
    if (typeFilter && p.type !== typeFilter) return false
    if (statusFilter && p.status !== statusFilter) return false
    return true
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Manage Listings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Add, edit, or update the status of your properties.</p>
        </div>
        <button onClick={() => setAddOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white self-start sm:self-auto" style={{ background: '#0F3D2E' }}>
          <Plus size={16} /> Add New Listing
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 mb-5 flex flex-wrap gap-3 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search listings by title or location..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none bg-white" />
        </div>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white">
          <option value="">All Types</option>
          <option value="land">Land</option>
          <option value="house">House</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white">
          <option value="">All Statuses</option>
          <option value="available">Available</option>
          <option value="reserved">Reserved</option>
          <option value="sold-out">Sold Out</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <List className="mx-auto mb-3 opacity-20" size={40} />
            <p className="font-medium text-gray-500">You haven't added any listings yet.</p>
            <p className="text-sm mt-1">Click "Add New Listing" to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Image', 'Title', 'Type', 'Location', 'Price', 'Size', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <img src={p.image} alt="" className="w-14 h-10 rounded-lg object-cover" />
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <p className="font-medium text-gray-900 line-clamp-1">{p.title}</p>
                    </td>
                    <td className="px-4 py-3 capitalize text-gray-600">{p.type}</td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{p.location}</td>
                    <td className="px-4 py-3 font-semibold whitespace-nowrap" style={{ color: '#0F3D2E' }}>{formatPrice(p.price)}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{p.size}</td>
                    <td className="px-4 py-3">
                      <select
                        defaultValue={p.status}
                        className="text-xs px-2 py-1.5 rounded-lg border border-gray-200 bg-white focus:outline-none capitalize"
                        style={{ color: p.status === 'available' ? '#166534' : p.status === 'reserved' ? '#854d0e' : '#991b1b' }}
                      >
                        <option value="available">Available</option>
                        <option value="reserved">Reserved</option>
                        <option value="sold-out">Sold Out</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="Edit"><Edit2 size={14} /></button>
                        <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" onClick={() => setDeleteTarget(p.title)} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Listing Modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-bg" style={{ background: 'rgba(15,61,46,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b sticky top-0 bg-white z-10">
              <h2 className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Add New Listing</h2>
              <button onClick={() => { setAddOpen(false); setSaved(false) }} className="text-gray-400 hover:text-gray-700"><X size={22} /></button>
            </div>
            <div className="p-6">
              {saved ? (
                <div className="text-center py-8">
                  <CheckCircle size={40} color="#0F3D2E" className="mx-auto mb-3" />
                  <h3 className="font-serif font-bold text-xl mb-2" style={{ color: '#0F3D2E' }}>Listing Published!</h3>
                  <p className="text-gray-500 text-sm">It's now live on your website.</p>
                  <button onClick={() => { setAddOpen(false); setSaved(false) }} className="mt-5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: '#0F3D2E' }}>Done</button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setSaved(true) }} className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Property Title *</label>
                    <input required placeholder="e.g. Premium Land — Lokogoma" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Type *</label>
                      <select className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none bg-white">
                        <option>Land</option>
                        <option>House</option>
                        <option disabled>Rental (Coming Soon)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Status *</label>
                      <select className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none bg-white">
                        <option>Available</option>
                        <option>Reserved</option>
                        <option>Sold Out</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Location *</label>
                    <input required placeholder="e.g. Lokogoma, Abuja" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Price (₦) *</label>
                      <input required type="number" placeholder="15000000" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Discount %</label>
                      <input type="number" min="0" max="100" placeholder="e.g. 20" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Plot / House Size *</label>
                      <input required placeholder="e.g. 250sqm" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Title Type</label>
                      <select className="w-full border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none bg-white">
                        <option>C of O</option>
                        <option>Deed of Assignment</option>
                        <option>Registered Title</option>
                        <option>Right of Occupancy</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Amenities / Features</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Furnished', 'Parking', 'Security', 'Water Supply', 'Power Backup', 'BQ / Boys Quarters'].map(f => (
                        <label key={f} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                          <input type="checkbox" className="accent-[#0F3D2E]" /> {f}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Description</label>
                    <textarea rows={3} placeholder="Describe the property..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none resize-none" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Images</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center text-sm text-gray-400 hover:border-[#0F3D2E] hover:text-[#0F3D2E] transition-colors cursor-pointer">
                      Drag & drop images here, or click to browse
                    </div>
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer mb-3">
                      <input type="checkbox" className="accent-[#0F3D2E]" /> Enable Payment Plan
                    </label>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button type="button" className="flex-1 py-3 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">Save as Draft</button>
                    <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90" style={{ background: '#0F3D2E' }}>Publish Listing</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
              <Trash2 size={20} className="text-red-600" />
            </div>
            <h3 className="font-serif font-bold text-xl mb-2 text-gray-900">Delete this listing?</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              This will permanently remove <strong>"{deleteTarget}"</strong> from your website. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={() => setDeleteTarget(null)} className="flex-1 py-3 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors">Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Helper to avoid undefined reference
function List(props: React.SVGProps<SVGSVGElement> & { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={props.size ?? 24} height={props.size ?? 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
      <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  )
}

// --- INQUIRIES ---
const INQUIRIES = [
  { name: 'Adaeze Okonkwo', contact: '+234 803 000 0001', email: 'adaeze@email.com', property: 'Land — Lokogoma', message: "I'm interested in the 250sqm plot. Is it still available? I'd like to know more about the payment plan options.", source: 'Contact Form', status: 'New', date: '13 Jul 2026' },
  { name: 'Emeka Nwosu', contact: '+234 811 000 0002', email: 'emeka@email.com', property: 'Executive Duplex — Apo', message: 'Can I get more details about the payment plan? How long can I spread the installment?', source: 'WhatsApp Widget', status: 'Contacted', date: '12 Jul 2026' },
  { name: 'Blessing Eze', contact: '+234 706 000 0003', email: 'blessing@uk.com', property: 'Innovation City Plot', message: "I live in the UK and want to invest in Abuja land. Is a remote inspection available? I can't travel right now.", source: 'Contact Form', status: 'New', date: '11 Jul 2026' },
  { name: 'Fatima Usman', contact: '+234 802 000 0004', email: 'fatima@email.com', property: 'Luxury Bungalow — Guzape', message: 'I visited the property last week and I would like to make a reservation. What are the next steps?', source: 'Contact Form', status: 'Closed', date: '9 Jul 2026' },
]

const INQUIRY_STATUS: Record<string, { bg: string; text: string; label: string }> = {
  New: { bg: 'rgba(200,162,92,0.15)', text: '#854d0e', label: 'New' },
  Contacted: { bg: '#dbeafe', text: '#1e40af', label: 'Contacted' },
  Closed: { bg: '#f3f4f6', text: '#6b7280', label: 'Closed' },
}

export function AdminInquiries() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<number | null>(null)
  const [note, setNote] = useState('')

  const filtered = INQUIRIES.filter(i => {
    const q = search.toLowerCase()
    if (q && !i.name.toLowerCase().includes(q) && !i.email.toLowerCase().includes(q)) return false
    if (statusFilter && i.status !== statusFilter) return false
    return true
  })

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Inquiries</h1>
        <p className="text-sm text-gray-500 mt-0.5">Messages from your contact form, chatbot, and website visitors.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 mb-5 flex flex-wrap gap-3 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none bg-white" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white">
          <option value="">All Statuses</option>
          <option>New</option>
          <option>Contacted</option>
          <option>Closed</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <MessageCircle size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium text-gray-500">No inquiries yet.</p>
            <p className="text-sm mt-1">New messages from your website will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Name', 'Property of Interest', 'Source', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((inq, i) => {
                  const s = INQUIRY_STATUS[inq.status]
                  return (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-gray-900">{inq.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{inq.contact}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-600 max-w-[160px]">
                        <p className="line-clamp-1">{inq.property}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-500 whitespace-nowrap">{inq.source}</td>
                      <td className="px-5 py-4">
                        <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: s.bg, color: s.text }}>{inq.status}</span>
                      </td>
                      <td className="px-5 py-4 text-gray-400 whitespace-nowrap">{inq.date}</td>
                      <td className="px-5 py-4">
                        <button onClick={() => setSelected(i)} className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors">View</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Detail Modal */}
      {selected !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
            <div className="flex items-start justify-between p-5 border-b" style={{ borderColor: 'rgba(15,61,46,0.1)' }}>
              <div>
                <h3 className="font-serif font-bold text-lg text-gray-900">{INQUIRIES[selected].name}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{INQUIRIES[selected].contact} · {INQUIRIES[selected].email}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-700 ml-4"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3 rounded-xl" style={{ background: '#F8F7F4' }}>
                  <div className="text-xs text-gray-400 mb-0.5">Property Interest</div>
                  <div className="font-medium text-gray-800">{INQUIRIES[selected].property}</div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: '#F8F7F4' }}>
                  <div className="text-xs text-gray-400 mb-0.5">Source</div>
                  <div className="font-medium text-gray-800">{INQUIRIES[selected].source}</div>
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Message</div>
                <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-xl p-4">{INQUIRIES[selected].message}</p>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Internal Notes</label>
                <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Add notes about this inquiry..." rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none resize-none" />
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 flex gap-3">
              <a
                href={`https://wa.me/2347067318141?text=${encodeURIComponent('Hi ' + INQUIRIES[selected].name + ', thank you for your inquiry about ' + INQUIRIES[selected].property)}`}
                target="_blank" rel="noopener noreferrer"
                className="flex-1 py-2.5 text-center text-sm font-semibold rounded-xl text-white flex items-center justify-center gap-2"
                style={{ background: '#25D366' }}
              >
                <MessageCircle size={15} /> Reply via WhatsApp
              </a>
              <button onClick={() => setSelected(null)} className="flex-1 py-2.5 text-sm font-semibold rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
                Mark as Closed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// --- BOOKINGS ---
const BOOKINGS = [
  { name: 'Fatima Usman', phone: '+234 803 111 0001', property: 'Land — Karsana', date: '15 Jul 2026', time: '10:00 AM', status: 'Upcoming' },
  { name: 'Chukwuemeka Ibe', phone: '+234 811 222 0002', property: 'Luxury Bungalow', date: '16 Jul 2026', time: '2:00 PM', status: 'Upcoming' },
  { name: 'Ngozi Adeyemi', phone: '+234 706 333 0003', property: 'Modern Terrace', date: '12 Jul 2026', time: '11:00 AM', status: 'Completed' },
  { name: 'Kabiru Musa', phone: '+234 802 444 0004', property: 'Innovation City Plot', date: '10 Jul 2026', time: '3:00 PM', status: 'Cancelled' },
]

const BOOKING_STATUS: Record<string, { bg: string; text: string }> = {
  Upcoming: { bg: '#dcfce7', text: '#166534' },
  Completed: { bg: '#dbeafe', text: '#1e40af' },
  Cancelled: { bg: '#fee2e2', text: '#991b1b' },
}

export function AdminBookings() {
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = statusFilter ? BOOKINGS.filter(b => b.status === statusFilter) : BOOKINGS

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Inspection Bookings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all scheduled site inspections.</p>
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white self-start">
          <option value="">All Statuses</option>
          <option>Upcoming</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Calendar size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium text-gray-500">No inspection bookings yet.</p>
            <p className="text-sm mt-1">Requests submitted through the website will show up here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Name', 'Phone', 'Property', 'Date & Time', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((b, i) => {
                  const s = BOOKING_STATUS[b.status]
                  return (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-semibold text-gray-900">{b.name}</td>
                      <td className="px-5 py-4 text-gray-500">{b.phone}</td>
                      <td className="px-5 py-4 text-gray-700 max-w-[180px]">
                        <p className="line-clamp-1">{b.property}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-700 whitespace-nowrap">{b.date} · {b.time}</td>
                      <td className="px-5 py-4">
                        <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: s.bg, color: s.text }}>{b.status}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-1.5 flex-wrap">
                          {b.status === 'Upcoming' && (
                            <>
                              <button className="text-xs px-2.5 py-1.5 rounded-lg text-white transition-opacity hover:opacity-80" style={{ background: '#0F3D2E' }}>Confirm</button>
                              <button className="text-xs px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600">Reschedule</button>
                              <button className="text-xs px-2.5 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600">Cancel</button>
                            </>
                          )}
                          {b.status === 'Upcoming' && (
                            <button className="text-xs px-2.5 py-1.5 rounded-lg border border-blue-200 hover:bg-blue-50 text-blue-600">Complete</button>
                          )}
                          {b.status !== 'Upcoming' && (
                            <span className="text-xs text-gray-400 italic">No actions</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// --- TRANSACTIONS ---
const TRANSACTIONS = [
  { id: 'LSR-2026-001', buyer: 'Adaeze Okonkwo', property: 'Land — Lokogoma', amount: '₦15,000,000', type: 'Full Payment', status: 'Successful', date: '10 Jul 2026' },
  { id: 'LSR-2026-002', buyer: 'Emeka Nwosu', property: 'Executive Duplex', amount: '₦25,000,000', type: 'Deposit', status: 'Successful', date: '8 Jul 2026' },
  { id: 'LSR-2026-003', buyer: 'Blessing Eze', property: 'Innovation City Plot', amount: '₦10,000,000', type: 'Deposit', status: 'Pending', date: '5 Jul 2026' },
  { id: 'LSR-2026-004', buyer: 'Tunde Adeleke', property: 'Choice Land — Karsana', amount: '₦26,000,000', type: 'Full Payment', status: 'Failed', date: '3 Jul 2026' },
]

const TX_STATS = [
  { label: 'Total Revenue', value: '₦50M', color: '#0F3D2E', bg: 'rgba(15,61,46,0.08)' },
  { label: 'Successful', value: '31', color: '#059669', bg: '#dcfce7' },
  { label: 'Pending', value: '4', color: '#d97706', bg: '#fef3c7' },
  { label: 'Failed', value: '1', color: '#dc2626', bg: '#fee2e2' },
]

const TX_STATUS: Record<string, { bg: string; text: string }> = {
  Successful: { bg: '#dcfce7', text: '#166534' },
  Pending: { bg: '#fef9c3', text: '#854d0e' },
  Failed: { bg: '#fee2e2', text: '#991b1b' },
}

export function AdminTransactions() {
  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Transactions</h1>
        <p className="text-sm text-gray-500 mt-0.5">All payments processed through Paystack.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {TX_STATS.map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
            <div className="text-2xl font-bold font-serif mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        {TRANSACTIONS.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="font-medium text-gray-500">No transactions yet.</p>
            <p className="text-sm mt-1">Payments made through the website will appear here automatically.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Transaction ID', 'Buyer', 'Property', 'Amount', 'Type', 'Status', 'Date', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {TRANSACTIONS.map(t => {
                  const s = TX_STATUS[t.status]
                  return (
                    <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-4 font-mono text-xs text-gray-500">{t.id}</td>
                      <td className="px-4 py-4 font-semibold text-gray-900 whitespace-nowrap">{t.buyer}</td>
                      <td className="px-4 py-4 text-gray-600 max-w-[150px]"><p className="line-clamp-1">{t.property}</p></td>
                      <td className="px-4 py-4 font-semibold whitespace-nowrap" style={{ color: '#0F3D2E' }}>{t.amount}</td>
                      <td className="px-4 py-4 text-gray-600 whitespace-nowrap">{t.type}</td>
                      <td className="px-4 py-4">
                        <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: s.bg, color: s.text }}>{t.status}</span>
                      </td>
                      <td className="px-4 py-4 text-gray-400 whitespace-nowrap">{t.date}</td>
                      <td className="px-4 py-4">
                        <button className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors">Receipt</button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// --- SETTINGS ---
const ADMIN_ACCOUNTS = [
  { name: 'Chika Roberts', email: 'admin@lillys.ng', role: 'Super Admin' },
  { name: 'Amaka Okafor', email: 'amaka@lillys.ng', role: 'Editor' },
]

export function AdminSettings() {
  const [saved, setSaved] = useState(false)
  const [addAdmin, setAddAdmin] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 3500)
  }

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Update your company details and site information.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Company Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <h2 className="font-serif font-bold text-lg mb-5" style={{ color: '#0F3D2E' }}>Company Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Company Name</label>
              <input defaultValue="Lillys Scout Realty Ltd" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Tagline</label>
              <input defaultValue="Your Trusted Guide to Safe and Genuine Property Investments" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">About Text</label>
              <textarea defaultValue="Lillys Scout Realty Ltd was built on a simple belief: property investment shouldn't be a gamble." rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none resize-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Logo Upload</label>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center text-sm text-gray-400 hover:border-[#0F3D2E] transition-colors cursor-pointer">
                Click to upload new logo (PNG with transparent background)
              </div>
            </div>
          </div>
        </div>

        {/* Contact Details */}
        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <h2 className="font-serif font-bold text-lg mb-5" style={{ color: '#0F3D2E' }}>Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Phone Number', defaultValue: '+234 706 731 8141' },
              { label: 'WhatsApp Number', defaultValue: '2347067318141' },
              { label: 'Email Address', defaultValue: 'lillyintegratedservices35@gmail.com' },
              { label: 'Office Address', defaultValue: 'Abuja, FCT, Nigeria' },
              { label: 'Office Hours', defaultValue: 'Mon-Sat 9:00 AM - 6:00 PM' },
            ].map(({ label, defaultValue }) => (
              <div key={label} className={label === 'Office Address' || label === 'Office Hours' ? 'sm:col-span-2' : ''}>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">{label}</label>
                <input defaultValue={defaultValue} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
              </div>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <h2 className="font-serif font-bold text-lg mb-5" style={{ color: '#0F3D2E' }}>Social Links</h2>
          <div className="space-y-4">
            {['Facebook', 'Instagram', 'TikTok', 'Threads'].map(s => (
              <div key={s}>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">{s}</label>
                <input placeholder={`https://${s.toLowerCase()}.com/lillysscoutrealty`} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
              </div>
            ))}
          </div>
        </div>

        {/* Admin Accounts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Admin Accounts</h2>
            <button type="button" onClick={() => setAddAdmin(true)} className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg transition-colors" style={{ background: 'rgba(15,61,46,0.08)', color: '#0F3D2E' }}>
              <UserPlus size={14} /> Add New Admin
            </button>
          </div>
          <div className="rounded-xl overflow-hidden border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['Name', 'Email', 'Role', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ADMIN_ACCOUNTS.map((a, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{a.name}</td>
                    <td className="px-4 py-3 text-gray-500">{a.email}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ background: a.role === 'Super Admin' ? 'rgba(15,61,46,0.1)' : '#f3f4f6', color: a.role === 'Super Admin' ? '#0F3D2E' : '#6b7280' }}>
                        {a.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button type="button" className="text-xs px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors">Edit</button>
                        {a.role !== 'Super Admin' && (
                          <button type="button" className="text-xs px-2.5 py-1 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-colors">Remove</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-50 border border-green-200">
            <CheckCircle size={16} className="text-green-600 shrink-0" />
            <p className="text-sm text-green-700 font-medium">Settings updated successfully.</p>
          </div>
        )}

        <button type="submit" className="px-8 py-3.5 rounded-xl text-white text-sm font-bold transition-opacity hover:opacity-90" style={{ background: '#0F3D2E' }}>
          Save Changes
        </button>
      </form>

      {/* Add Admin Modal */}
      {addAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Add New Admin</h3>
              <button onClick={() => setAddAdmin(false)} className="text-gray-400 hover:text-gray-700"><X size={20} /></button>
            </div>
            <form onSubmit={e => { e.preventDefault(); setAddAdmin(false) }} className="space-y-4">
              <input required placeholder="Full Name" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
              <input required type="email" placeholder="Email Address" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none" />
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none bg-white">
                <option>Editor</option>
                <option>Super Admin</option>
              </select>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setAddAdmin(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600">Cancel</button>
                <button type="submit" className="flex-1 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: '#0F3D2E' }}>Add Admin</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
