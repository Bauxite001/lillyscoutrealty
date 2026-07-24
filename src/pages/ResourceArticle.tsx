import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Calendar, ArrowRight } from 'lucide-react'
import { ARTICLES } from './Resources'

export default function ResourceArticlePage() {
  const { slug } = useParams()
  const article = ARTICLES.find(a => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-serif font-bold text-gray-700">Article not found</p>
        <Link to="/resources" className="text-sm text-[#0F3D2E] underline">Back to Resources</Link>
      </div>
    )
  }

  const related = ARTICLES.filter(a => a.slug !== slug).slice(0, 3)

  const renderBody = (body: string) => {
    return body.split('\n\n').map((para, i) => {
      if (para.startsWith('**') && para.endsWith('**')) {
        return <h3 key={i} className="text-xl font-serif font-bold mt-6 mb-2" style={{ color: '#0F3D2E' }}>{para.replace(/\*\*/g, '')}</h3>
      }
      // Handle inline bold
      const parts = para.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i} className="text-gray-700 leading-relaxed mb-4">
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="font-semibold text-gray-900">{part.replace(/\*\*/g, '')}</strong>
            }
            return part
          })}
        </p>
      )
    })
  }

  return (
    <div>
      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden bg-gray-200">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(15,61,46,0.8) 100%)' }} />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Link to="/resources" className="flex items-center gap-1 text-sm text-gray-500 hover:text-[#0F3D2E] transition-colors">
            <ArrowLeft size={16} /> Back to Resources
          </Link>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: 'rgba(200,162,92,0.15)', color: '#C8A25C' }}>
            {article.category}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={12} />{article.readTime}</span>
          <span className="text-xs text-gray-400 flex items-center gap-1"><Calendar size={12} />{article.date}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-serif font-bold leading-tight mb-8" style={{ color: '#0F3D2E' }}>
          {article.title}
        </h1>

        {/* Body */}
        <article className="prose max-w-none">
          {renderBody(article.body)}
        </article>

        {/* Author */}
        <div className="mt-10 p-6 rounded-2xl flex items-center gap-4" style={{ background: '#F8F7F4', border: '1px solid rgba(15,61,46,0.08)' }}>
          <img
            src="https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=60&h=60&fit=crop&auto=format"
            alt="Chika Lillian Roberts"
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <div className="font-serif font-bold text-gray-900">Chika Lillian Roberts</div>
            <div className="text-sm text-gray-500">Founder, Lillys Scout Realty Ltd</div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-16">
          <h2 className="text-2xl font-serif font-bold mb-8" style={{ color: '#0F3D2E' }}>More Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map(a => (
              <Link key={a.slug} to={`/resources/${a.slug}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow" style={{ border: '1px solid rgba(15,61,46,0.06)' }}>
                  <div className="aspect-video overflow-hidden bg-gray-100">
                    <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold mb-1" style={{ color: '#C8A25C' }}>{a.category}</p>
                    <h3 className="text-sm font-serif font-bold text-gray-900 leading-snug line-clamp-2 mb-2">{a.title}</h3>
                    <span className="text-xs font-semibold flex items-center gap-1" style={{ color: '#0F3D2E' }}>Read <ArrowRight size={12} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
