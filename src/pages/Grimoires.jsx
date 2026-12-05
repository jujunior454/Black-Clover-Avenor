import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { grimoireCategories } from '../data/grimoires'
import { useContent, useReveal } from '../hooks/useContent'
import { BookGlyph, CloverGlyph } from '../components/effects/Glyphs'
import { PageHead, StateBlock, Toolbar, handleGlow } from '../components/ui'

export default function Grimoires() {
  const { data, error, loading } = useContent(contentService.getGrimoires)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Toutes')
  const revealRef = useReveal()

  const categories = ['Toutes', ...grimoireCategories]

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.trim().toLowerCase()
    return data.filter((g) => {
      const matchCat = category === 'Toutes' || g.category === category
      const matchText = !q || g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)
      return matchCat && matchText
    })
  }, [data, search, category])

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Les grimoires"
        title="Ouvrages du royaume"
        text="Le grimoire choisit son mage. Découvrez les catégories d’ouvrages répertoriées par les archivistes de la Veille Astrale — des catégories personnalisables selon l’évolution du projet."
      />

      <section className="section section--tight">
        <div className="container">
          <Toolbar
            search={search}
            onSearch={setSearch}
            placeholder="Rechercher un grimoire…"
            categories={categories}
            active={category}
            onCategory={setCategory}
            resultsCount={filtered.length}
          />

          {loading && <StateBlock variant="loading" />}
          {error && <StateBlock variant="error" onRetry={() => window.location.reload()} />}
          {data && filtered.length === 0 && !loading && <StateBlock variant="empty" />}

          <div className="grid grid--3">
            {filtered.map((grimoire, i) => (
              <Link
                key={grimoire.id}
                to={`/grimoires/${grimoire.id}`}
                className="card card--media reveal"
                style={{ '--card-accent': grimoire.accent, '--card-accent-glow': grimoire.accent, '--reveal-delay': `${(i % 6) * 70}ms` }}
                onMouseMove={handleGlow}
              >
                <div className="card__media">
                  {grimoire.category === 'Corrompu' ? <CloverGlyph /> : <BookGlyph />}
                </div>
                <div className="card__body">
                  <div className="detail-meta" style={{ margin: '0 0 0.6rem' }}>
                    <span className="tag" style={{ '--tag-color': grimoire.accent }}>{grimoire.category}</span>
                    <span className="tag tag--muted">{grimoire.rarity}</span>
                  </div>
                  <span className="card__title">{grimoire.name}</span>
                  <p className="card__text">{grimoire.tagline}</p>
                  <span className="card__link">Voir la fiche</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
