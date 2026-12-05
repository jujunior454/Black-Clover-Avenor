import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { getGuildeEmblem } from '../components/effects/Glyphs'
import { PageHead, StateBlock, Toolbar, handleGlow } from '../components/ui'

export default function Guildes() {
  const { data, error, loading } = useContent(contentService.getGuildes)
  const [search, setSearch] = useState('')
  const revealRef = useReveal()

  const filtered = useMemo(() => {
    if (!data) return []
    const q = search.trim().toLowerCase()
    if (!q) return data
    return data.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.motto.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q),
    )
  }, [data, search])

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Les guildes"
        title="Quatre bannières, un royaume"
        text="Rejoindre une guilde, c’est accepter ses valeurs et répondre de ses actes. Voici les quatre cercles fondateurs d’Avenor et leurs membres connus."
      />

      <section className="section section--tight">
        <div className="container">
          <Toolbar search={search} onSearch={setSearch} placeholder="Rechercher une guilde…" resultsCount={filtered.length} />

          {loading && <StateBlock variant="loading" />}
          {error && <StateBlock variant="error" onRetry={() => window.location.reload()} />}
          {data && filtered.length === 0 && !loading && <StateBlock variant="empty" />}

          <div className="grid grid--2">
            {filtered.map((guilde, i) => {
              const Emblem = getGuildeEmblem(guilde.emblem)
              return (
                <Link
                  key={guilde.id}
                  to={`/guildes/${guilde.id}`}
                  className="card card--media reveal"
                  style={{ '--card-accent': guilde.accent, '--card-accent-glow': guilde.accent, '--reveal-delay': `${i * 90}ms` }}
                  onMouseMove={handleGlow}
                >
                  <div className="card__media">
                    <Emblem />
                  </div>
                  <div className="card__body">
                    <div className="detail-meta" style={{ margin: '0 0 0.6rem' }}>
                      <span className="tag" style={{ '--tag-color': guilde.accent }}>{guilde.founded}</span>
                      <span className="tag tag--gold">{guilde.membersCount} membres</span>
                    </div>
                    <span className="card__title">{guilde.name}</span>
                    <p className="card__text" style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
                      « {guilde.motto} »
                    </p>
                    <p className="card__text">{guilde.description.slice(0, 140)}…</p>
                    <span className="card__link">Voir la guilde</span>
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
