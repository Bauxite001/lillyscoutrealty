import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'

const TERMS = [
  { term: 'Allocation Letter', def: 'A document issued by a government agency confirming that land has been allocated to an individual or organization.' },
  { term: 'C of O (Certificate of Occupancy)', def: 'Official government document confirming a person\'s legal right to occupy and use land for a specified period (up to 99 years).' },
  { term: 'Deed of Assignment', def: 'Legal document that formally transfers ownership of property from seller to buyer.' },
  { term: 'Excision', def: 'The legal process of removing a portion of land from a larger gazetted/acquired area for private allocation.' },
  { term: 'Gazette', def: 'Official government publication listing land that has been acquired, excised, or allocated.' },
  { term: 'Governor\'s Consent', def: 'Formal approval required from a state governor before a property title can be legally transferred.' },
  { term: 'Omo Onile', def: 'Individuals or groups claiming traditional land ownership rights, often requiring separate negotiation before purchase.' },
  { term: 'Power of Attorney', def: 'Legal document granting one person authority to act on behalf of another in property transactions.' },
  { term: 'Registered Title', def: 'A property title officially recorded with the land registry, offering stronger legal protection.' },
  { term: 'Right of Occupancy', def: 'The legal right to use and occupy land, typically granted by a state government under the Land Use Act.' },
  { term: 'Survey Plan', def: 'Registered document, prepared by a licensed surveyor, showing exact land boundaries and coordinates.' },
  { term: 'Title Search', def: 'Due-diligence process to verify the legal status and ownership history of a property before purchase.' },
]

export default function GlossaryPage() {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = TERMS.filter(t =>
    t.term.toLowerCase().includes(query.toLowerCase()) ||
    t.def.toLowerCase().includes(query.toLowerCase())
  )

  const groups = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').reduce((acc, letter) => {
    const terms = filtered.filter(t => t.term.toUpperCase().startsWith(letter))
    if (terms.length) acc[letter] = terms
    return acc
  }, {} as Record<string, typeof TERMS>)

  return (
    <div>
      {/* Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1652878530627-cc6f063e3947?w=1920&h=700&fit=crop&auto=format"
          alt="Glossary hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.93) 0%, rgba(15,61,46,0.82) 100%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Glossary</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-3">
            Real Estate Terms, Explained Simply
          </h1>
          <p className="text-white/70">
            Property documentation can be confusing. Here's a plain-language guide to the terms you'll come across.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="relative mb-10">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search a term…"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-white text-sm focus:outline-none shadow-sm"
            style={{ '--tw-ring-color': '#0F3D2E' } as React.CSSProperties}
          />
        </div>

        {/* Terms */}
        {Object.keys(groups).length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">📖</p>
            <p>No terms match your search. Try different keywords.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {Object.entries(groups).map(([letter, terms]) => (
              <div key={letter}>
                <h2 className="text-2xl font-serif font-bold mb-4 pb-2" style={{ color: '#0F3D2E', borderBottom: '2px solid rgba(200,162,92,0.3)' }}>
                  {letter}
                </h2>
                <div className="space-y-2">
                  {terms.map(({ term, def }) => (
                    <div
                      key={term}
                      className="rounded-xl overflow-hidden cursor-pointer"
                      style={{ border: '1px solid rgba(15,61,46,0.08)' }}
                      onClick={() => setExpanded(expanded === term ? null : term)}
                    >
                      <div className={`flex items-center justify-between px-5 py-4 transition-colors ${expanded === term ? '' : 'hover:bg-[#F8F7F4]'}`} style={{ background: expanded === term ? '#0F3D2E' : 'white' }}>
                        <span className={`font-semibold text-sm ${expanded === term ? 'text-white' : 'text-gray-800'}`}>{term}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${expanded === term ? 'rotate-180' : ''}`}
                          color={expanded === term ? '#C8A25C' : '#9ca3af'}
                        />
                      </div>
                      {expanded === term && (
                        <div className="px-5 py-4 bg-white">
                          <p className="text-sm text-gray-600 leading-relaxed">{def}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
