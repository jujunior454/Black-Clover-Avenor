import { Link } from 'react-router-dom'
import { SearchIcon } from '../effects/Glyphs'

export function SectionHead({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`section-head ${align === 'left' ? 'section-head--left' : ''} reveal`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function RuneDivider() {
  return (
    <div className="rune-divider reveal" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="currentColor">
        <path d="M32 12c3.4 5 9.6 4.2 12.4 1.2 1 3.9-2.1 8.6-7 9.3 4.9.7 8 5.4 7 9.3-2.8-3-9-3.8-12.4 1.2-3.4-5-9.6-4.2-12.4-1.2-1-3.9 2.1-8.6 7-9.3-4.9-.7-8-5.4-7-9.3 2.8 3 9 3.8 12.4-1.2Z" />
      </svg>
    </div>
  )
}

/**
 * Carte générique : glyphe illustratif SVG original, titre, texte et lien.
 * L'accent (couleur) est défini par l'accent de l'entité.
 */
export function MagicCard({ to, glyph: Glyph, title, text, accent, linkLabel = 'Découvrir', delay = 0 }) {
  return (
    <Link
      to={to}
      className="card card--media reveal"
      style={{ '--card-accent': accent, '--card-accent-glow': accent, '--reveal-delay': `${delay}ms` }}
      onMouseMove={handleGlow}
    >
      <div className="card__media">
        <Glyph />
      </div>
      <div className="card__body">
        <span className="card__title">{title}</span>
        <p className="card__text">{text}</p>
        <span className="card__link">{linkLabel}</span>
      </div>
    </Link>
  )
}

/** Effet de lueur suivant le curseur sur les cartes. */
export function handleGlow(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
  event.currentTarget.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
}

export function Toolbar({ search, onSearch, placeholder, categories, active, onCategory, resultsCount }) {
  return (
    <div className="toolbar">
      <div className="search">
        <SearchIcon />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
      </div>
      {categories && (
        <div className="filters" role="group" aria-label="Filtres par catégorie">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${active === cat ? 'is-active' : ''}`}
              aria-pressed={active === cat}
              onClick={() => onCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
      {typeof resultsCount === 'number' && (
        <p className="results-count" role="status">
          {resultsCount} résultat{resultsCount > 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}

export function StateBlock({ variant = 'loading', title, text, onRetry }) {
  if (variant === 'loading') {
    return (
      <div className="state" role="status" aria-live="polite">
        <div className="spinner" />
        <h3>Le mana s’assemble…</h3>
        <p>Chargement des contenus en cours.</p>
      </div>
    )
  }
  if (variant === 'empty') {
    return (
      <div className="state" style={{ '--card-accent': 'var(--muted)' }}>
        <h3>Aucun résultat</h3>
        <p>{text || 'Essayez un autre terme de recherche ou réinitialisez les filtres.'}</p>
      </div>
    )
  }
  return (
    <div className="state" style={{ '--card-accent': 'var(--red)' }} role="alert">
      <h3>Une perturbation magique est survenue</h3>
      <p>{text || 'Impossible de charger les contenus pour le moment. Veuillez réessayer.'}</p>
      {onRetry && (
        <button type="button" className="btn btn--ghost" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  )
}

export function StatList({ stats }) {
  return (
    <ul className="stat-list">
      {Object.entries(stats).map(([label, value]) => (
        <li key={label}>
          <span className="stat-label">{label}</span>
          <span className="stat-bar" aria-hidden="true">
            <span style={{ '--w': `${value}%` }} />
          </span>
          <span className="stat-value">{value}</span>
        </li>
      ))}
    </ul>
  )
}

export function PageHead({ eyebrow, title, text }) {
  return (
    <div className="container page-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h1>{title}</h1>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}
