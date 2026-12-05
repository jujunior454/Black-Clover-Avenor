import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { magicCategories } from '../data/magies'
import { useContent, useReveal } from '../hooks/useContent'
import { getMagicGlyph } from '../components/effects/Glyphs'
import { PageHead, StateBlock, Toolbar, handleGlow } from '../components/ui'

export default function Magies() {
  const { data, error, loading } = useContent(contentService.getMagies)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Toutes')
  const revealRef = useReveal()

  const categories = ['Toutes', ...magicCategories]

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.trim().toLowerCase()
    return data.filter((m) => {
      const matchCat = category === 'Toutes' || m.category === category
      const matchText =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.tagline.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.spells.some((s) => s.name.toLowerCase().includes(q))
      return matchCat && matchText
    })
  }, [data, search, category])

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Galerie des magies"
        title="Les affinités magiques"
        text="Chaque mage naît lié à une affinité unique. Explorez les magies du royaume, leurs techniques signature et leurs forces."
      />

      <section className="section section--tight">
        <div className="container">
          <Toolbar
            search={search}
            onSearch={setSearch}
            placeholder="Rechercher une magie, un sort…"
            categories={categories}
            active={category}
            onCategory={setCategory}
            resultsCount={filtered.length}
          />

          {loading && <StateBlock variant="loading" />}
          {error && <StateBlock variant="error" onRetry={() => window.location.reload()} />}
          {data && filtered.length === 0 && !loading && <StateBlock variant="empty" />}

          <div className="grid grid--3">
            {filtered.map((magie, i) => {
              const Glyph = getMagicGlyph(magie.id)
              return (
                <Link
                  key={magie.id}
                  to={`/magies/${magie.id}`}
                  className="card card--media reveal"
                  style={{ '--card-accent': magie.accent, '--card-accent-glow': magie.accent, '--reveal-delay': `${(i % 6) * 70}ms` }}
                  onMouseMove={handleGlow}
                >
                  <div className="card__media">
                    <Glyph />
                  </div>
                  <div className="card__body">
                    <div className="detail-meta" style={{ margin: '0 0 0.6rem' }}>
                      <span className="tag" style={{ '--tag-color': magie.accent }}>{magie.category}</span>
                      <span className="tag tag--muted">{magie.rarity}</span>
                    </div>
                    <span className="card__title">{magie.name}</span>
                    <p className="card__text">{magie.tagline}</p>
                    <span className="card__link">Voir la fiche</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
