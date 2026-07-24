import React from 'react'
import { Link } from 'react-router-dom'
import { List, MessageSquare, Calendar, CreditCard, TrendingUp, Plus, Eye } from 'lucide-react'
import { PROPERTIES, formatPrice } from '@/data/properties'

const STATS = [
  { label: 'Total Listings', value: '24', icon: List, color: '#0F3D2E', bg: 'rgba(15,61,46,0.08)' },
  { label: 'New Inquiries (Month)', value: '18', icon: MessageSquare, color: '#2563eb', bg: '#dbeafe' },
  { label: 'Inspections Booked', value: '7', icon: Calendar, color: '#d97706', bg: '#fef3c7' },
  { label: 'Revenue (Month)', value: '₦42M', icon: CreditCard, color: '#059669', bg: '#dcfce7' },
]

const RECENT_INQUIRIES = [
  { name: 'Adaeze Okonkwo', contact: '+234 803 XXX XXXX', property: 'Land — Lokogoma', status: 'New', date: 'Today' },
  { name: 'Emeka Nwosu', contact: 'emeka@email.com', property: 'Executive Duplex — Apo', status: 'Contacted', date: 'Yesterday' },
  { name: 'Blessing Eze', contact: '+234 706 XXX XXXX', property: 'Innovation City Plot', status: 'New', date: '2 days ago' },
]

const RECENT_BOOKINGS = [
  { name: 'Fatima Usman', property: 'Land — Karsana', date: '15 Jul 2026', time: '10:00 AM', status: 'Upcoming' },
  { name: 'Chukwuemeka Ibe', property: 'Luxury Bungalow', date: '16 Jul 2026', time: '2:00 PM', status: 'Upcoming' },
  { name: 'Ngozi Adeyemi', property: 'Modern Terrace', date: '12 Jul 2026', time: '11:00 AM', status: 'Completed' },
]

const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  New: { bg: '#dbeafe', text: '#1e40af' },
  Contacted: { bg: '#fef9c3', text: '#854d0e' },
  Upcoming: { bg: '#dcfce7', text: '#166534' },
  Completed: { bg: '#f3f4f6', text: '#6b7280' },
}

export default function AdminDashboard() {
  return (
    <div>
      {/* Welcome */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-serif font-bold" style={{ color: '#0F3D2E' }}>Welcome back, Admin 👋</h1>
          <p className="text-sm text-gray-500 mt-1">Here's what's happening with Lillys Scout Realty today.</p>
        </div>
        <Link to="/admin/listings" className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90" style={{ background: '#0F3D2E' }}>
          <Plus size={16} /> Add Listing
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                <Icon size={18} color={color} />
              </div>
              <TrendingUp size={14} className="text-green-500" />
            </div>
            <div className="text-2xl font-bold font-serif mb-1" style={{ color }}>{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Recent Inquiries */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-serif font-bold text-gray-900">Recent Inquiries</h2>
            <Link to="/admin/inquiries" className="text-xs font-semibold" style={{ color: '#0F3D2E' }}>View All</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {RECENT_INQUIRIES.map((inq, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900">{inq.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{inq.property}</p>
                </div>
                <div className="flex items-center gap-3 ml-4 shrink-0">
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={STATUS_STYLE[inq.status] as React.CSSProperties}>
                    {inq.status}
                  </span>
                  <span className="text-xs text-gray-400">{inq.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-serif font-bold text-gray-900">Recent Bookings</h2>
            <Link to="/admin/bookings" className="text-xs font-semibold" style={{ color: '#0F3D2E' }}>View All</Link>
          </div>
          <div className="divide-y divide-gray-100">
            {RECENT_BOOKINGS.map((b, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{b.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{b.date} · {b.time}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={STATUS_STYLE[b.status] as React.CSSProperties}>
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Listings Performance */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-serif font-bold text-gray-900">Listings Performance</h2>
          <Link to="/admin/listings" className="text-xs font-semibold" style={{ color: '#0F3D2E' }}>Manage All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Property', 'Type', 'Price', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider px-6 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {PROPERTIES.slice(0, 4).map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <span className="font-medium text-gray-900 line-clamp-1">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 capitalize text-gray-600">{p.type}</td>
                  <td className="px-6 py-4 font-semibold" style={{ color: '#0F3D2E' }}>{formatPrice(p.price)}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2.5 py-1 rounded-full capitalize font-medium" style={{
                      background: p.status === 'available' ? '#dcfce7' : p.status === 'reserved' ? '#fef9c3' : '#fee2e2',
                      color: p.status === 'available' ? '#166534' : p.status === 'reserved' ? '#854d0e' : '#991b1b',
                    }}>
                      {p.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-600">Edit</button>
                      <Link to={`/properties/${p.id}`} className="text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 border border-gray-200 hover:bg-gray-50 transition-colors text-gray-600">
                        <Eye size={12} /> View
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
