import { Link } from 'react-router-dom'
import { universe } from '../data/univers'
import { PageHead, SectionHead, RuneDivider } from '../components/ui'
import { useReveal } from '../hooks/useContent'
import { RuneGlyph } from '../components/effects/Glyphs'

export default function Univers() {
  const revealRef = useReveal()

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="L’univers"
        title="Le royaume d’Avenor"
        text={universe.intro}
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHead eyebrow="Chroniques" title="Histoire du royaume" align="left" />
          <div className="grid grid--2">
            {universe.history.map((era, i) => (
              <article key={era.title} className="card reveal" style={{ '--reveal-delay': `${i * 90}ms` }}>
                <svg viewBox="0 0 64 64" className="card__glyph" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M32 16c-5-3.5-12-4.5-20-3.5v36c8-1 15 0 20 3.5 5-3.5 12-4.5 20-3.5v-36c-8-1-15 0-20 3.5ZM32 16v36" />
                </svg>
                <span className="card__title">{era.title}</span>
                <p className="card__text">{era.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Règles"
            title="Les lois de la magie"
            text="Quatre principes régissent l’usage du mana dans tout le royaume. Les ignorer, c’est se placer hors-la-loi."
          />
          <div className="grid grid--2">
            {universe.rules.map((rule, i) => (
              <article key={rule.title} className="card reveal" style={{ '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)', '--reveal-delay': `${i * 90}ms` }}>
                <RuneGlyph className="card__glyph" />
                <span className="card__title">{rule.title}</span>
                <p className="card__text">{rule.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Cartographie" title="Lieux emblématiques" align="left" />
          <div className="grid grid--2">
            {universe.places.map((place, i) => (
              <article key={place.title} className="card reveal" style={{ '--reveal-delay': `${i * 80}ms` }}>
                <span className="card__title">{place.title}</span>
                <p className="card__text">{place.text}</p>
              </article>
            ))}
          </div>

          <RuneDivider />

          <SectionHead eyebrow="Glossaire" title="Lexique d’Avenor" align="left" />
          <dl className="grid grid--2" style={{ rowGap: '1.4rem' }}>
            {universe.glossary.map((entry) => (
              <div key={entry.term} className="detail-section reveal" style={{ marginBottom: 0 }}>
                <dt>
                  <h3 style={{ marginBottom: '0.3rem' }}>{entry.term}</h3>
                </dt>
                <dd style={{ margin: 0 }}>
                  <p className="card__text">{entry.def}</p>
                </dd>
              </div>
            ))}
          </dl>

          <div className="cta-panel reveal" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.6rem' }}>Envie d’en savoir plus ?</h2>
            <p className="lead" style={{ margin: '0 auto 1.8rem' }}>
              Les guildes, les magies et les grimoires n’attendent que toi.
            </p>
            <div className="hero__actions" style={{ marginBottom: 0 }}>
              <Link to="/guildes" className="btn btn--primary">
                Découvrir les guildes
              </Link>
              <Link to="/grimoires" className="btn btn--ghost">
                Voir les grimoires
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
