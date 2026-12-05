import { Link, useParams } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { StateBlock } from '../components/ui'
import { CloverGlyph } from '../components/effects/Glyphs'

export default function ActualiteDetail() {
  const { id } = useParams()
  const { data, error, loading } = useContent(() => contentService.getActualite(id))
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
          text="Cette actualité est introuvable dans les chroniques du royaume."
          onRetry={() => window.location.assign('/actualites')}
        />
      </div>
    )
  }

  return (
    <div className="page" ref={revealRef}>
      <article className="container section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)', maxWidth: '820px' }}>
        <Link to="/actualites" className="back-link">
          ← Toutes les actualités
        </Link>

        <div className="detail-meta" style={{ marginBottom: '0.8rem' }}>
          <span className="tag tag--gold">{data.category}</span>
          {data.pinned && <span className="tag tag--red">À la une</span>}
        </div>
        <span className="news-card__date">
          {new Date(data.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
        <h1>{data.title}</h1>

        <div
          className="reveal"
          style={{
            display: 'grid',
            placeItems: 'center',
            padding: '3rem 0',
            margin: '2rem 0',
            borderBlock: '1px solid var(--line)',
          }}
        >
          <span style={{ width: 72, display: 'block', color: 'var(--gold)', filter: 'drop-shadow(0 0 24px var(--gold-glow))' }}>
            <CloverGlyph />
          </span>
        </div>

        {data.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} style={{ fontSize: '1.05rem', marginBottom: '1.2em' }}>
            {paragraph}
          </p>
        ))}
      </article>
    </div>
  )
}
