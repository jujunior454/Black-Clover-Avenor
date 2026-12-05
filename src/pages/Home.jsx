import { Link } from 'react-router-dom'
import { features, heroStats, site } from '../data/site'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import Particles from '../components/effects/Particles'
import { CloverGlyph } from '../components/effects/Glyphs'
import { MagicCard, RuneDivider, SectionHead, StateBlock } from '../components/ui'

function FeatureCard({ feature, delay }) {
  const glyphMap = {
    grimoires: 'book',
    magies: 'flame',
    guildes: 'shield',
    personnages: 'star',
    univers: 'rune',
    communaute: 'clover',
  }
  const glyph = glyphMap[feature.id] ?? 'clover'
  const paths = {
    book: 'M32 16c-5-3.5-12-4.5-20-3.5v36c8-1 15 0 20 3.5 5-3.5 12-4.5 20-3.5v-36c-8-1-15 0-20 3.5ZM32 16v36M18 26h8M18 34h8',
    flame: 'M32 6c6 10 16 14 16 28a16 16 0 0 1-32 0c0-7 3-11 6-15 .8 4 2.5 6.5 5.5 8-1.5-7-1-14 4.5-21Z',
    shield: 'M32 6 52 14v16c0 14-8 23-20 28C20 53 12 44 12 30V14Z',
    star: 'M32 8l6.5 15.5L54 25l-11 10 3 16.5L32 43l-14 8.5 3-16.5-11-10 15.5-1.5Z',
    rune: 'M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48Zm0 10 7 14-7 14-7-14Z',
    clover: 'M32 12c3.4 5 9.6 4.2 12.4 1.2 1 3.9-2.1 8.6-7 9.3 4.9.7 8 5.4 7 9.3-2.8-3-9-3.8-12.4 1.2-3.4-5-9.6-4.2-12.4-1.2-1-3.9 2.1-8.6 7-9.3-4.9-.7-8-5.4-7-9.3 2.8 3 9 3.8 12.4-1.2Z',
  }
  return (
    <Link
      to={feature.to}
      className="card reveal"
      style={{ '--card-accent': feature.accent, '--card-accent-glow': feature.accent, '--reveal-delay': `${delay}ms` }}
      onMouseMove={handleCardGlow}
    >
      <svg viewBox="0 0 64 64" className="card__glyph" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d={paths[glyph]} />
      </svg>
      <span className="card__title">{feature.title}</span>
      <p className="card__text">{feature.text}</p>
      <span className="card__link">Explorer</span>
    </Link>
  )
}

function handleCardGlow(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
  event.currentTarget.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
}

function LatestNews() {
  const { data, error, loading } = useContent(contentService.getActualites)
  const revealRef = useReveal()

  return (
    <section className="section section--alt" ref={revealRef}>
      <div className="container">
        <SectionHead
          eyebrow="Chroniques"
          title="Dernières actualités"
          text="Annonces, événements et mises à jour du royaume d’Avenor."
        />
        {loading && <StateBlock variant="loading" />}
        {error && <StateBlock variant="error" />}
        {data && (
          <div className="grid grid--3">
            {data.slice(0, 3).map((item, i) => (
              <Link
                key={item.id}
                to={`/actualites/${item.id}`}
                className="card news-card reveal"
                style={{ '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)', '--reveal-delay': `${i * 90}ms` }}
              >
                <span className="news-card__date">
                  {new Date(item.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
                <span className="tag tag--gold">{item.category}</span>
                <h3 style={{ marginTop: '0.9rem' }}>{item.title}</h3>
                <p className="news-card__excerpt">{item.excerpt}</p>
                <span className="card__link">Lire l’article</span>
              </Link>
            ))}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: '2.4rem' }} className="reveal">
          <Link to="/actualites" className="btn btn--ghost">
            Toutes les actualités
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const revealRef = useReveal()

  return (
    <>
      <section className="hero">
        <Particles />
        <div className="hero__fx">
          <span className="hero__rune hero__rune--1" />
          <span className="hero__rune hero__rune--2" />
        </div>
        <div className="container hero__inner">
          <p className="hero__eyebrow">Projet communautaire fantasy</p>
          <h1>BLACK CLOVER AVENOR</h1>
          <p className="hero__tagline">
            La magie forge les légendes. <em>À toi d’écrire la tienne.</em>
          </p>
          <div className="hero__actions">
            <Link to="/univers" className="btn btn--primary">
              Découvrir l’univers
            </Link>
            <a
              href={site.discordUrl}
              className="btn btn--gold"
              target={site.discordUrl === '#' ? undefined : '_blank'}
              rel="noreferrer"
            >
              Rejoindre la communauté
            </a>
          </div>
          <div className="hero__stats">
            {heroStats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <span className="hero__scroll">Défiler</span>
      </section>

      <section className="section" ref={revealRef}>
        <div className="container">
          <SectionHead
            eyebrow="Le projet"
            title="Bienvenue dans le royaume d’Avenor"
            text={site.description}
          />
          <RuneDivider />
          <div className="grid grid--3" style={{ marginTop: '2rem' }}>
            {features.map((feature, i) => (
              <FeatureCard key={feature.id} feature={feature} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <LatestNews />

      <section className="section">
        <div className="container">
          <div className="cta-panel reveal">
            <span className="eyebrow">L’aventure commence</span>
            <h2>Prêt à recevoir ton grimoire ?</h2>
            <p className="lead" style={{ margin: '0 auto 2rem' }}>
              Rejoins la communauté, choisis ta guilde et participe à la Cérémonie d’Attribution du prochain Tournoi des Sceaux.
            </p>
            <Link to="/communaute" className="btn btn--primary">
              Rejoindre la communauté
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
