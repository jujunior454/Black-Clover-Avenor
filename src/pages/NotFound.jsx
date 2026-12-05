import { Link } from 'react-router-dom'
import { CloverGlyph } from '../components/effects/Glyphs'

export default function NotFound() {
  return (
    <div className="page container section" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div>
        <span style={{ width: 64, display: 'block', margin: '0 auto 1.5rem', color: 'var(--violet)', filter: 'drop-shadow(0 0 18px var(--violet-glow))' }}>
          <CloverGlyph />
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3.4rem)' }}>Page introuvable</h1>
        <p className="lead" style={{ margin: '0 auto 2rem' }}>
          Cette page s’est évanouie dans le mana. Revenez sur le chemin des veilleurs.
        </p>
        <Link to="/" className="btn btn--primary">
          Retour à l’accueil
        </Link>
      </div>
    </div>
  )
}
