import { Link, useParams } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { getMagicGlyph } from '../components/effects/Glyphs'
import { StateBlock } from '../components/ui'

export default function MagieDetail() {
  const { id } = useParams()
  const { data, error, loading } = useContent(() => contentService.getMagie(id))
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
          text="Cette magie est introuvable dans les archives du royaume."
          onRetry={() => window.location.assign('/magies')}
        />
      </div>
    )
  }

  const Glyph = getMagicGlyph(data.id)

  return (
    <div className="page" ref={revealRef}>
      <div className="container section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <Link to="/magies" className="back-link">
          ← Toutes les magies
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
          <section className="detail-section reveal">
            <h3>Techniques signature</h3>
            {data.spells.map((spell) => (
              <article key={spell.name} style={{ marginBottom: '1.3rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <strong style={{ fontFamily: 'var(--font-display)' }}>{spell.name}</strong>
                  <span className="tag tag--muted">{spell.rank}</span>
                </div>
                <p className="card__text">{spell.text}</p>
              </article>
            ))}
          </section>

          <div className="reveal">
            <section className="detail-section" style={{ '--card-accent': data.accent }}>
              <h3>Forces</h3>
              <div className="member-row">
                {data.strengths.map((s) => (
                  <span key={s} className="tag" style={{ '--tag-color': data.accent }}>{s}</span>
                ))}
              </div>
            </section>
            <section className="detail-section" style={{ '--card-accent': 'var(--red)' }}>
              <h3>Limites</h3>
              <div className="member-row">
                {data.weaknesses.map((w) => (
                  <span key={w} className="tag tag--red">{w}</span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
