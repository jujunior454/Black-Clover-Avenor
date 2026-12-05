import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { characterCategories } from '../data/personnages'
import { useContent, useReveal } from '../hooks/useContent'
import { PageHead, StateBlock, Toolbar, handleGlow } from '../components/ui'

const categoryAccents = {
  Capitaine: 'var(--gold)',
  Vétéran: 'var(--cyan)',
  Élite: 'var(--violet)',
  Recrue: 'var(--muted)',
  Antagoniste: 'var(--red)',
}

export default function Personnages() {
  const { data, error, loading } = useContent(contentService.getPersonnages)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Tous')
  const revealRef = useReveal()

  const categories = ['Tous', ...characterCategories]

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.trim().toLowerCase()
    return data.filter((p) => {
      const matchCat = category === 'Tous' || p.category === category
      const matchText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.magic.toLowerCase().includes(q) ||
        (p.guilde && p.guilde.toLowerCase().includes(q))
      return matchCat && matchText
    })
  }, [data, search, category])

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Personnages"
        title="Les mages d’Avenor"
        text="Capitaines légendaires, vétérans chevronnés ou recrues prometteuses : consultez les fiches détaillées des personnages du projet. Fiches personnalisables et évolutives."
      />

      <section className="section section--tight">
        <div className="container">
          <Toolbar
            search={search}
            onSearch={setSearch}
            placeholder="Rechercher un personnage, une magie…"
            categories={categories}
            active={category}
            onCategory={setCategory}
            resultsCount={filtered.length}
          />

          {loading && <StateBlock variant="loading" />}
          {error && <StateBlock variant="error" onRetry={() => window.location.reload()} />}
          {data && filtered.length === 0 && !loading && <StateBlock variant="empty" />}

          <div className="grid grid--3">
            {filtered.map((p, i) => (
              <Link
                key={p.id}
                to={`/personnages/${p.id}`}
                className="card card--media reveal"
                style={{
                  '--card-accent': categoryAccents[p.category] ?? 'var(--violet)',
                  '--card-accent-glow': categoryAccents[p.category] ?? 'var(--violet)',
                  '--reveal-delay': `${(i % 6) * 70}ms`,
                }}
                onMouseMove={handleGlow}
              >
                <div className="card__media">
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '3.4rem',
                      fontWeight: 700,
                      color: 'var(--card-accent)',
                      textShadow: '0 0 24px var(--card-accent-glow)',
                    }}
                    aria-hidden="true"
                  >
                    {p.name.charAt(0)}
                  </span>
                </div>
                <div className="card__body">
                  <div className="detail-meta" style={{ margin: '0 0 0.6rem' }}>
                    <span className="tag" style={{ '--tag-color': categoryAccents[p.category] ?? 'var(--violet)' }}>{p.category}</span>
                    <span className="tag tag--muted">{p.magic}</span>
                  </div>
                  <span className="card__title">{p.name}</span>
                  <p className="card__text">{p.title}</p>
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
