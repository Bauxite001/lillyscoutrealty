import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X, Minus } from 'lucide-react'
import { PROPERTIES, formatFullPrice } from '@/data/properties'

const FIELDS = [
  { key: 'price', label: 'Price', render: (p: (typeof PROPERTIES)[0]) => formatFullPrice(p.price) },
  { key: 'location', label: 'Location', render: (p: (typeof PROPERTIES)[0]) => p.location },
  { key: 'size', label: 'Plot / House Size', render: (p: (typeof PROPERTIES)[0]) => p.size },
  { key: 'type', label: 'Type', render: (p: (typeof PROPERTIES)[0]) => p.type.charAt(0).toUpperCase() + p.type.slice(1) },
  { key: 'titleType', label: 'Title Type', render: (p: (typeof PROPERTIES)[0]) => p.titleType || (p.type === 'house' ? 'C of O' : '—') },
  { key: 'discount', label: 'Discount Available', render: (p: (typeof PROPERTIES)[0]) => p.discount ? `Up to ${p.discount}%` : 'None' },
  { key: 'paymentPlan', label: 'Payment Plan', render: (p: (typeof PROPERTIES)[0]) => p.paymentPlan ? `${p.paymentPlan.months} months` : 'Outright only' },
  { key: 'status', label: 'Status', render: (p: (typeof PROPERTIES)[0]) => p.status.replace('-', ' ') },
]

export default function ComparisonPage() {
  const [searchParams] = useSearchParams()
  const [selected, setSelected] = useState<string[]>([])

  useEffect(() => {
    const ids = searchParams.get('ids')?.split(',').filter(Boolean) || []
    setSelected(ids.slice(0, 3))
  }, [searchParams])

  const selectedProps = selected.map(id => PROPERTIES.find(p => p.id === id)).filter(Boolean) as typeof PROPERTIES

  const addProperty = (id: string) => {
    if (!selected.includes(id) && selected.length < 3) {
      setSelected([...selected, id])
    }
  }

  const removeProperty = (id: string) => setSelected(selected.filter(s => s !== id))

  const available = PROPERTIES.filter(p => !selected.includes(p.id))

  return (
    <div>
      {/* Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1707623988408-ab88c9981730?w=1920&h=700&fit=crop&auto=format"
          alt="Comparison hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.92) 0%, rgba(15,61,46,0.78) 100%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Comparison Tool</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-3">
            Compare Properties Side by Side
          </h1>
          <p className="text-white/70">
            Choose up to three listings and see exactly how they stack up before you decide.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Add Property Selector */}
        {selected.length < 3 && (
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-500 mb-3">Add a property to compare ({3 - selected.length} slot{3 - selected.length === 1 ? '' : 's'} remaining):</p>
            <select
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none min-w-64"
              defaultValue=""
              onChange={e => { if (e.target.value) { addProperty(e.target.value); e.target.value = '' } }}
            >
              <option value="">Select a property…</option>
              {available.map(p => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </div>
        )}

        {selected.length === 0 ? (
          <div className="text-center py-20 rounded-2xl bg-white" style={{ border: '1px dashed rgba(15,61,46,0.2)' }}>
            <p className="text-5xl mb-4">⚖️</p>
            <h2 className="text-xl font-serif font-bold mb-2" style={{ color: '#0F3D2E' }}>Nothing to Compare Yet</h2>
            <p className="text-gray-500 text-sm max-w-sm mx-auto">
              Add properties from the selector above, or use the "Add to Compare" button on the Properties page to start comparing.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr>
                  <th className="text-left py-4 pr-6 text-sm font-semibold text-gray-400 uppercase tracking-wider w-40">
                    Feature
                  </th>
                  {selectedProps.map(p => (
                    <th key={p.id} className="py-4 px-4 text-center min-w-52">
                      <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm mb-2" style={{ border: '1px solid rgba(15,61,46,0.08)' }}>
                        <button
                          onClick={() => removeProperty(p.id)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-red-100 hover:text-red-600 transition-colors z-10"
                        >
                          <X size={14} />
                        </button>
                        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                          <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                          <p className="text-xs font-semibold leading-snug text-left text-gray-800">{p.title}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                  {/* Empty slots */}
                  {Array.from({ length: 3 - selected.length }).map((_, i) => (
                    <th key={i} className="py-4 px-4 text-center min-w-52">
                      <div className="rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center aspect-[4/3]">
                        <span className="text-sm text-gray-400">Add property</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {FIELDS.map(field => (
                  <tr key={field.key} className="hover:bg-[#F8F7F4] transition-colors">
                    <td className="py-4 pr-6 text-sm font-medium text-gray-500">{field.label}</td>
                    {selectedProps.map(p => (
                      <td key={p.id} className="py-4 px-4 text-center text-sm font-semibold" style={{ color: '#0F3D2E' }}>
                        {field.render(p)}
                      </td>
                    ))}
                    {Array.from({ length: 3 - selected.length }).map((_, i) => (
                      <td key={i} className="py-4 px-4 text-center">
                        <Minus size={14} className="mx-auto text-gray-300" />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
