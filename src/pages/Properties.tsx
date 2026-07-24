import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { MapPin, SlidersHorizontal, X, Plus } from 'lucide-react'
import { PROPERTIES, formatPrice, type PropertyType, type PropertyStatus } from '@/data/properties'

const LOCATIONS = ['Apo', 'Lokogoma', 'Karsana', 'Guzape', 'Kuje', 'Lugbe', 'Mpape']
const STATUSES: { val: PropertyStatus | ''; label: string }[] = [
  { val: '', label: 'All Statuses' },
  { val: 'available', label: 'Available' },
  { val: 'reserved', label: 'Reserved' },
  { val: 'sold-out', label: 'Sold Out' },
]

const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  available: { bg: '#dcfce7', text: '#166534' },
  reserved: { bg: '#fef9c3', text: '#854d0e' },
  'sold-out': { bg: '#fee2e2', text: '#991b1b' },
}

const PER_PAGE = 6

export default function PropertiesPage() {
  const [searchParams] = useSearchParams()
  const [filterType, setFilterType] = useState<PropertyType | ''>((searchParams.get('type') as PropertyType) || '')
  const [filterLocation, setFilterLocation] = useState(searchParams.get('location') || '')
  const [filterStatus, setFilterStatus] = useState<PropertyStatus | ''>('')
  const [priceMax, setPriceMax] = useState(500000000)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [compareList, setCompareList] = useState<string[]>([])

  useEffect(() => {
    setFilterType((searchParams.get('type') as PropertyType) || '')
    setFilterLocation(searchParams.get('location') || '')
  }, [searchParams])

  const filtered = PROPERTIES.filter(p => {
    if (filterType && p.type !== filterType) return false
    if (filterLocation && !p.location.toLowerCase().includes(filterLocation.toLowerCase())) return false
    if (filterStatus && p.status !== filterStatus) return false
    if (p.price > priceMax) return false
    return true
  })

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const toggleCompare = (id: string) => {
    setCompareList(l => l.includes(id) ? l.filter(i => i !== id) : [...l.slice(-2), id])
  }

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 block">Type</label>
        <div className="flex flex-wrap gap-2">
          {(['', 'land', 'house'] as const).map(t => (
            <button
              key={t}
              onClick={() => { setFilterType(t); setPage(1) }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filterType === t ? 'text-white' : 'text-gray-600 hover:border-gray-300'}`}
              style={{ background: filterType === t ? '#0F3D2E' : '#F8F7F4', border: '1px solid', borderColor: filterType === t ? '#0F3D2E' : '#e5e7eb' }}
            >
              {t === '' ? 'All' : t === 'land' ? 'Land' : 'Houses'}
            </button>
          ))}
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 border border-dashed border-gray-300"
            disabled
          >
            Rentals <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full ml-1">Soon</span>
          </button>
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 block">Location</label>
        <select
          value={filterLocation}
          onChange={e => { setFilterLocation(e.target.value); setPage(1) }}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white"
        >
          <option value="">All Locations</option>
          {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 block">Status</label>
        <select
          value={filterStatus}
          onChange={e => { setFilterStatus(e.target.value as PropertyStatus | ''); setPage(1) }}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none bg-white"
        >
          {STATUSES.map(s => <option key={s.val} value={s.val}>{s.label}</option>)}
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 block">
          Max Price: {formatPrice(priceMax)}
        </label>
        <input
          type="range" min={5000000} max={500000000} step={5000000}
          value={priceMax}
          onChange={e => { setPriceMax(Number(e.target.value)); setPage(1) }}
          className="w-full accent-[#0F3D2E]"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>₦5M</span><span>₦500M</span>
        </div>
      </div>

      <button
        onClick={() => { setFilterType(''); setFilterLocation(''); setFilterStatus(''); setPriceMax(500000000); setPage(1) }}
        className="w-full py-2.5 text-sm text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  )

  return (
    <div>
      {/* Header */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=700&fit=crop&auto=format"
          alt="Properties hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(15,61,46,0.93) 0%, rgba(15,61,46,0.7) 70%, rgba(15,61,46,0.4) 100%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#C8A25C' }}>All Properties</p>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">Find Your Next Investment</h1>
          <p className="text-white/70 text-sm max-w-xl">
            Verified land and homes across Abuja's most promising locations — filtered your way.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          {/* Desktop Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
              <h3 className="font-serif font-bold text-lg mb-6" style={{ color: '#0F3D2E' }}>Filters</h3>
              <FilterPanel />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            {/* Mobile filter trigger + results count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">{filtered.length} propert{filtered.length === 1 ? 'y' : 'ies'} found</p>
              <button
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border border-gray-200 bg-white"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
            </div>

            {paginated.length === 0 ? (
              <div className="text-center py-20 rounded-2xl bg-white" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                <p className="text-5xl mb-4">🔍</p>
                <h3 className="font-serif font-bold text-xl mb-2" style={{ color: '#0F3D2E' }}>No Properties Found</h3>
                <p className="text-gray-500 text-sm max-w-sm mx-auto">
                  No properties match your filters right now. Try adjusting your search, or message us directly — we may have something not yet listed.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paginated.map(p => {
                  const statusStyle = STATUS_STYLE[p.status]
                  const inCompare = compareList.includes(p.id)
                  return (
                    <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: p.type === 'land' ? '#fef3c7' : '#dbeafe', color: p.type === 'land' ? '#92400e' : '#1e40af' }}>
                            {p.type === 'land' ? 'Land' : 'House'}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full capitalize" style={{ background: statusStyle.bg, color: statusStyle.text }}>
                            {p.status.replace('-', ' ')}
                          </span>
                        </div>
                        {p.discount && (
                          <div className="absolute top-3 right-3">
                            <span className="text-xs font-bold px-2 py-1 rounded-full bg-[#0F3D2E] text-white">{p.discount}% OFF</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-xs text-gray-400 flex items-center gap-1 mb-1"><MapPin size={11} />{p.location}</p>
                        <h3 className="font-serif font-semibold text-gray-900 mb-2 leading-snug line-clamp-2">{p.title}</h3>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-lg font-bold" style={{ color: '#0F3D2E' }}>{formatPrice(p.price)}</span>
                          <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{p.size}</span>
                        </div>
                        <div className="flex gap-2">
                          <Link
                            to={`/properties/${p.id}`}
                            className="flex-1 py-2.5 text-center text-xs font-semibold rounded-xl text-white transition-opacity hover:opacity-90"
                            style={{ background: '#0F3D2E' }}
                          >
                            View Details
                          </Link>
                          <button
                            onClick={() => toggleCompare(p.id)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${inCompare ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]' : 'border-gray-200 text-gray-500 hover:border-[#0F3D2E]'}`}
                            title="Add to Compare"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-10">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${page === i + 1 ? 'text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                    style={{ background: page === i + 1 ? '#0F3D2E' : 'transparent' }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Compare bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 py-4 px-6 flex items-center justify-between shadow-2xl" style={{ background: '#0F3D2E' }}>
          <div className="flex items-center gap-3">
            <span className="text-white/80 text-sm">{compareList.length} selected for comparison</span>
            {compareList.map(id => {
              const p = PROPERTIES.find(x => x.id === id)
              return p ? (
                <span key={id} className="text-xs px-3 py-1 rounded-full text-[#0F3D2E] font-medium" style={{ background: '#C8A25C' }}>
                  {p.title.split('—')[0].trim()}
                </span>
              ) : null
            })}
          </div>
          <div className="flex items-center gap-3">
            <Link
              to={`/comparison?ids=${compareList.join(',')}`}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold text-[#0F3D2E]"
              style={{ background: '#C8A25C' }}
            >
              Compare Now
            </Link>
            <button onClick={() => setCompareList([])} className="text-white/60 hover:text-white">
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <div className="relative ml-auto w-80 max-w-full bg-white h-full overflow-y-auto shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif font-bold text-lg" style={{ color: '#0F3D2E' }}>Filters</h3>
              <button onClick={() => setDrawerOpen(false)} className="text-gray-400 hover:text-gray-700"><X size={22} /></button>
            </div>
            <FilterPanel />
            <button onClick={() => setDrawerOpen(false)} className="mt-6 w-full py-3 rounded-xl text-sm font-semibold text-white" style={{ background: '#0F3D2E' }}>
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
