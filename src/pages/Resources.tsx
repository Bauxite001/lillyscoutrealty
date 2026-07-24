import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, CheckCircle } from 'lucide-react'

const CATEGORIES = ['All', 'Buying Guides', 'Investment Tips', 'Market Updates', 'Legal & Documentation']

export const ARTICLES = [
  {
    slug: 'money-mistakes-property-investor',
    category: 'Investment Tips',
    title: '5 Money Mistakes to Avoid as a Property Investor',
    excerpt: 'Waiting for prices to drop, ignoring hidden costs, buying without due diligence — here\'s what\'s quietly costing investors money, and how to avoid it.',
    readTime: '5 min read',
    date: 'July 2026',
    image: 'https://images.unsplash.com/photo-1611432579402-7037e3e2c1e4?w=800&h=500&fit=crop&auto=format',
    body: `Every property investor eventually learns these lessons — the question is whether they learn them before or after losing money.

**1. Waiting for prices to drop.**
In growing locations, prices rarely fall — they climb. Every month you wait in a rising market is money you've already spent without knowing it.

**2. Ignoring hidden costs.**
Survey fees, documentation charges, and development levies add up — always ask for the full cost breakdown before committing. A ₦15M plot can carry ₦2M in additional charges.

**3. Buying without due diligence.**
A good price means nothing if the title isn't clean. Always verify: Is the C of O registered? Is there a Deed of Assignment? Has the land been excised? A trusted scout does this for you.

**4. Buying based on hype.**
Social media buzz isn't a substitute for a site inspection. Visit the land. Check the roads, the drainage, the neighbourhood trajectory. What looks like a goldmine online can be a flood plain in person.

**5. Skipping professional guidance.**
A verified agent or scout costs far less than a land dispute. Omo Onile disputes, fake titles, double-sales — these are real, and they are preventable with the right guide.

Invest smart. Avoid the costly mistakes — build wealth that lasts.`,
  },
  {
    slug: 'c-of-o-vs-deed-of-assignment',
    category: 'Legal & Documentation',
    title: 'C of O vs. Deed of Assignment: What\'s the Difference?',
    excerpt: 'Two documents, two very different levels of protection. Here\'s what every buyer needs to understand before signing anything.',
    readTime: '4 min read',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1643297550841-1386b3a10612?w=800&h=500&fit=crop&auto=format',
    body: `When buying property in Nigeria, the documents matter as much as the land itself. Two of the most commonly confused are the Certificate of Occupancy (C of O) and the Deed of Assignment. Here's what you need to know.

**Certificate of Occupancy (C of O)**
This is a government-issued document confirming your right to occupy land for up to 99 years. It's the gold standard of Nigerian land documentation. A C of O means the title has been officially registered with the state government.

**Deed of Assignment**
This transfers ownership from one private party to another. It's a valid document — but it depends entirely on the validity of the original title. If the seller doesn't have a clean title, you inherit their problems.

**Which is safer?**
A C of O is generally safer because it involves government verification. A Deed of Assignment can be legitimate, but always trace it back to the root title. At Lillys Scout Realty, we verify both before listing.

**What to do**
Never accept documentation at face value. Do a title search at the land registry, and always work with a verified real estate professional.`,
  },
  {
    slug: 'land-emerging-estates-appreciation',
    category: 'Market Updates',
    title: 'Why Land in Emerging Estates Appreciates Faster',
    excerpt: 'The story of an estate can change fast — cashew trees today, tarred roads and rising value tomorrow. Here\'s how to spot the signs early.',
    readTime: '6 min read',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1783260606376-046b461ba2bc?w=800&h=500&fit=crop&auto=format',
    body: `Some of Abuja's most valuable real estate today was scrubland five years ago. Understanding the indicators of an emerging estate can mean buying at ₦10M and watching it hit ₦25M in three years.

**Signs of a developing estate:**
- Government infrastructure projects nearby (roads, schools, hospitals)
- Increasing corporate or commercial development
- Proximity to existing developed estates
- Active construction on adjacent plots
- Rising demand from the diaspora or growing middle class

**Why buy before it's developed?**
Early entry means lower prices, better plot choices, and maximum appreciation room. By the time roads are tarred and streetlights are up, prices have already moved.

**The Abuja example**
Areas like Lokogoma, Karsana, and Pyakasa were largely undeveloped a decade ago. Today, they command premium prices and are home to thousands of families.

**Our approach**
We scout locations before we list them. If we're showing you a plot, we've already verified the trajectory — not just the title.`,
  },
  {
    slug: 'first-time-buyer-site-inspections',
    category: 'Buying Guides',
    title: 'A First-Time Buyer\'s Guide to Site Inspections',
    excerpt: 'What to look for, what to ask, and what should never be skipped before you commit to a property.',
    readTime: '7 min read',
    date: 'May 2026',
    image: 'https://images.unsplash.com/photo-1523286680734-c387ced73af5?w=800&h=500&fit=crop&auto=format',
    body: `A site inspection is the single most important step in a property purchase. It's not a formality — it's your last line of defence before committing real money.

**What to check on a land inspection:**
- Physical boundaries — does it match the survey plan?
- Road access — tarred, stone base, or dirt track?
- Flood risk — is the land on low ground? Does water pool after rain?
- Neighbourhood — what's being built nearby? What's the development trajectory?
- Neighbours — are there any Omo Onile disputes in the area?

**What to check on a house inspection:**
- Structural integrity — cracks in walls, water stains, roof condition
- Plumbing and drainage — flush every toilet, run every tap
- Electrical — check the distribution board, outlets, and meter
- Title documents — physically verify, don't just take photos

**Questions to always ask:**
1. Who is the original owner?
2. Has the title ever been disputed?
3. What is the full cost (including levies and development charges)?
4. What is the timeline for documentation?

**Never skip an inspection.** Social media photos can be misleading. Virtual tours can miss structural issues. Nothing replaces being on the ground.`,
  },
  {
    slug: 'outright-payment-vs-installments',
    category: 'Investment Tips',
    title: 'Outright Payment vs. Installments: Which Saves You More?',
    excerpt: 'A breakdown of when paying in full makes sense — and when a payment plan is the smarter move.',
    readTime: '5 min read',
    date: 'May 2026',
    image: 'https://images.unsplash.com/photo-1745725427804-4d94df0c5eb7?w=800&h=500&fit=crop&auto=format',
    body: `Choosing between outright payment and an installment plan isn't just about what you can afford today — it's about what makes the most financial sense for your specific situation.

**Outright Payment**
Paying in full typically unlocks a 20–30% discount. On a ₦15M plot, that's a saving of up to ₦4.5M. Beyond the savings, you also get faster title processing and a stronger negotiating position.

*Best for:* Buyers with available capital who want maximum savings and fastest completion.

**Installment Plan**
Spreading payment over 6–24 months allows you to enter the market without needing the full amount upfront. The trade-off: you pay the full listed price (or close to it) and wait longer for complete ownership.

*Best for:* Buyers with steady income but limited immediate capital. The key is buying now (before prices rise) rather than waiting to save the full amount.

**The hidden math**
If a property is appreciating at 15% per year and you wait 18 months to save for outright payment, you may have "saved" 25% on paper but watched the price rise 22%. In a rising market, being in the market beats waiting to optimise.

**Our recommendation**
If you can afford outright, do it — the discount pays for itself. If not, don't wait. Use an installment plan, get into the market, and let appreciation work in your favour.`,
  },
]

export default function ResourcesPage() {
  const [category, setCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filtered = category === 'All' ? ARTICLES : ARTICLES.filter(a => a.category === category)

  return (
    <div>
      {/* Header */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1621763068889-b2730f1b6f61?w=1920&h=700&fit=crop&auto=format"
          alt="Resources hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,61,46,0.95) 0%, rgba(15,61,46,0.8) 100%)' }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Resources</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-3">
            Guides to Help You Invest Smarter
          </h1>
          <p className="text-white/70">
            Everything you need to know before you buy — from documentation to market timing.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat ? 'text-white' : 'text-gray-600 hover:border-gray-300'}`}
              style={{ background: category === cat ? '#0F3D2E' : '#F8F7F4', border: '1px solid', borderColor: category === cat ? '#0F3D2E' : '#e5e7eb' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map(article => (
            <Link key={article.slug} to={`/resources/${article.slug}`} className="group block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'rgba(200,162,92,0.15)', color: '#C8A25C' }}>
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={11} />{article.readTime}</span>
                  </div>
                  <h2 className="font-serif font-bold text-lg leading-snug mb-2 text-gray-900 group-hover:text-[#0F3D2E] transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">{article.excerpt}</p>
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: '#0F3D2E' }}>
                    Read More <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-20 rounded-2xl p-10 text-center" style={{ background: '#0F3D2E' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#C8A25C' }}>Stay Informed</p>
          <h2 className="text-2xl font-serif font-bold text-white mb-3">Get New Listings Before Everyone Else</h2>
          <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Fresh listings, investment guides, and Abuja market insights — direct to your inbox.
          </p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2 text-white"><CheckCircle size={18} color="#C8A25C" /> You're subscribed!</div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSubscribed(true) }} className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email" className="flex-1 rounded-xl px-4 py-3 text-sm bg-white text-gray-800 focus:outline-none" />
              <button type="submit" className="px-6 py-3 rounded-xl text-sm font-semibold text-[#0F3D2E] whitespace-nowrap" style={{ background: '#C8A25C' }}>Subscribe</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
