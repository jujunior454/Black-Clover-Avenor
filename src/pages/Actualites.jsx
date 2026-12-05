import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { newsCategories } from '../data/actualites'
import { useContent, useReveal } from '../hooks/useContent'
import { PageHead, StateBlock, Toolbar } from '../components/ui'
import { CloverGlyph } from '../components/effects/Glyphs'

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Actualites() {
  const { data, error, loading } = useContent(contentService.getActualites)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Toutes')
  const revealRef = useReveal()

  const categories = ['Toutes', ...newsCategories]

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.trim().toLowerCase()
    return data
      .filter((a) => {
        const matchCat = category === 'Toutes' || a.category === category
        const matchText = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
        return matchCat && matchText
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [data, search, category])

  const [featured, ...rest] = filtered

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Actualités"
        title="Chroniques du royaume"
        text="Annonces officielles, événements communautaires et mises à jour du projet BLACK CLOVER AVENOR."
      />

      <section className="section section--tight">
        <div className="container">
          <Toolbar
            search={search}
            onSearch={setSearch}
            placeholder="Rechercher une actualité…"
            categories={categories}
            active={category}
            onCategory={setCategory}
            resultsCount={filtered.length}
          />

          {loading && <StateBlock variant="loading" />}
          {error && <StateBlock variant="error" onRetry={() => window.location.reload()} />}
          {data && filtered.length === 0 && !loading && <StateBlock variant="empty" />}

          {featured && (
            <Link to={`/actualites/${featured.id}`} className="news-featured reveal">
              <div className="news-featured__art">
                <CloverGlyph />
              </div>
              <div className="news-featured__body">
                <div className="detail-meta" style={{ margin: '0 0 0.8rem' }}>
                  <span className="tag tag--gold">{featured.category}</span>
                  {featured.pinned && <span className="tag tag--red">À la une</span>}
                </div>
                <span className="news-card__date">{formatDate(featured.date)}</span>
                <h2 style={{ fontSize: '1.5rem' }}>{featured.title}</h2>
                <p className="news-card__excerpt">{featured.excerpt}</p>
                <span className="card__link">Lire l’article</span>
              </div>
            </Link>
          )}

          <div className="grid grid--3">
            {rest.map((item, i) => (
              <Link
                key={item.id}
                to={`/actualites/${item.id}`}
                className="card news-card reveal"
                style={{ '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)', '--reveal-delay': `${(i % 3) * 80}ms` }}
              >
                <span className="news-card__date">{formatDate(item.date)}</span>
                <span className="tag tag--gold">{item.category}</span>
                <h3 style={{ marginTop: '0.9rem' }}>{item.title}</h3>
                <p className="news-card__excerpt">{item.excerpt}</p>
                <span className="card__link">Lire l’article</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
