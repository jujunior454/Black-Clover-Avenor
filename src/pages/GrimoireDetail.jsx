import { Link, useParams } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { BookGlyph, CloverGlyph } from '../components/effects/Glyphs'
import { StateBlock, StatList } from '../components/ui'

export default function GrimoireDetail() {
  const { id } = useParams()
  const { data, error, loading } = useContent(() => contentService.getGrimoire(id))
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
          text="Ce grimoire est introuvable dans les archives du royaume."
          onRetry={() => window.location.assign('/grimoires')}
        />
      </div>
    )
  }

  const Glyph = data.category === 'Corrompu' ? CloverGlyph : BookGlyph

  return (
    <div className="page" ref={revealRef}>
      <div className="container section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <Link to="/grimoires" className="back-link">
          ← Tous les grimoires
        </Link>

        <div className="detail-hero">
          <div className="detail-hero__art" style={{ '--card-accent': data.accent, '--card-accent-glow': data.accent }}>
            <Glyph />
          </div>
          <div>
            <div className="detail-meta" style={{ marginBottom: '0.8rem' }}>
              <span className="tag" style={{ '--tag-color': data.accent }}>{data.category}</span>
              <span className="tag tag--gold">{data.rarity}</span>
            </div>
            <h1>{data.name}</h1>
            <p className="lead" style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>
              {data.tagline}
            </p>
            <p>{data.description}</p>
          </div>
        </div>

        <div className="grid grid--2">
          <section className="detail-section reveal" style={{ '--card-accent': data.accent }}>
            <h3>Caractéristiques</h3>
            <StatList stats={Object.fromEntries(data.traits.map((t) => [t.label, t.value]))} />
          </section>
          <section className="detail-section reveal">
            <h3>Notes des archivistes</h3>
            <p className="card__text" style={{ fontSize: '1rem', color: 'var(--ink-soft)' }}>{data.notes}</p>
          </section>
        </div>
      </div>
    </div>
  )
}
