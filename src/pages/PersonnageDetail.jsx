import { Link, useParams } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { StateBlock, StatList } from '../components/ui'
import { CloverGlyph } from '../components/effects/Glyphs'

const categoryAccents = {
  Capitaine: 'var(--gold)',
  Vétéran: 'var(--cyan)',
  Élite: 'var(--violet)',
  Recrue: 'var(--muted)',
  Antagoniste: 'var(--red)',
}

export default function PersonnageDetail() {
  const { id } = useParams()
  const { data, error, loading } = useContent(() => contentService.getPersonnage(id))
  const revealRef = useReveal()

  if (loading) {
    return (
      <div className="page container section">
        <StateBlock variant="loading" />
      </div>
    )
  }
  if (error || !data) {
    return (
      <div className="page container section">
        <StateBlock
          variant="error"
          text="Ce personnage est introuvable dans les registres du royaume."
          onRetry={() => window.location.assign('/personnages')}
        />
      </div>
    )
  }

  const accent = categoryAccents[data.category] ?? 'var(--violet)'

  return (
    <div className="page" ref={revealRef}>
      <div className="container section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <Link to="/personnages" className="back-link">
          ← Tous les personnages
        </Link>

        <div className="detail-hero">
          <div className="detail-hero__art" style={{ '--card-accent': accent, '--card-accent-glow': accent }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '5rem',
                fontWeight: 700,
                color: accent,
                textShadow: '0 0 32px var(--card-accent-glow)',
              }}
              aria-hidden="true"
            >
              {data.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="detail-meta" style={{ marginBottom: '0.8rem' }}>
              <span className="tag" style={{ '--tag-color': accent }}>{data.category}</span>
              <span className="tag tag--muted">{data.guilde}</span>
            </div>
            <h1>{data.name}</h1>
            <p className="lead" style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>{data.title}</p>
            <p style={{ fontStyle: 'italic', color: 'var(--violet)' }}>« {data.quote} »</p>
            <p>{data.description}</p>
          </div>
        </div>

        <div className="grid grid--2">
          <section className="detail-section reveal" style={{ '--card-accent': accent }}>
            <h3>Caractéristiques</h3>
            <StatList stats={data.stats} />
          </section>

          <div className="reveal">
            <section className="detail-section">
              <h3>Profil magique</h3>
              <ul className="stat-list">
                <li style={{ gridTemplateColumns: '140px 1fr' }}>
                  <span className="stat-label">Magie</span>
                  <span style={{ color: 'var(--ink)' }}>{data.magic}</span>
                </li>
                <li style={{ gridTemplateColumns: '140px 1fr' }}>
                  <span className="stat-label">Grimoire</span>
                  <span style={{ color: 'var(--ink)' }}>{data.grimoire}</span>
                </li>
                <li style={{ gridTemplateColumns: '140px 1fr' }}>
                  <span className="stat-label">Guilde</span>
                  <span style={{ color: 'var(--ink)' }}>{data.guilde}</span>
                </li>
              </ul>
            </section>
            <section className="detail-section" style={{ '--card-accent': 'var(--gold)' }}>
              <h3>Chroniques</h3>
              <div className="member-row" style={{ alignItems: 'center', gap: '1rem' }}>
                <span style={{ width: 34, flexShrink: 0, color: 'var(--gold)' }}>
                  <CloverGlyph />
                </span>
                <p className="card__text" style={{ fontSize: '1rem', color: 'var(--ink-soft)' }}>{data.lore}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
