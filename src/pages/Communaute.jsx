import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { useReveal } from '../hooks/useContent'
import { PageHead, SectionHead } from '../components/ui'
import Particles from '../components/effects/Particles'
import { DiscordIcon } from '../components/effects/Glyphs'

const pillars = [
  {
    title: 'Rôp et immersion',
    text: 'Incarne ton mage : crée ta fiche personnage, rejoins une guilde et participe aux scènes orchestrées par l’équipe lore.',
  },
  {
    title: 'Événements réguliers',
    text: 'Tournoi des Sceaux, soirées quiz, ateliers de création de grimoires : il se passe toujours quelque chose dans le royaume.',
  },
  {
    title: 'Création partagée',
    text: 'Illustrations, récits, fiches de magies : les meilleures créations de la communauté rejoignent les archives officielles du site.',
  },
  {
    title: 'Entraide et bienveillance',
    text: 'Nouveau venu ou vétéran, chacun trouve sa place. L’équipe de modération veille à une ambiance respectueuse pour tous.',
  },
]

export default function Communaute() {
  const revealRef = useReveal()
  const hasDiscord = site.discordUrl && site.discordUrl !== '#'

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Communauté"
        title="La légende s’écrit à plusieurs"
        text="BLACK CLOVER AVENOR est avant tout une communauté. Rejoins le serveur Discord pour rencontrer les mages du royaume, participer aux événements et faire évoluer le projet."
      />

      <section className="section section--tight">
        <div className="container">
          <div className="cta-panel reveal" style={{ position: 'relative' }}>
            <Particles className="hero__fx" density={30} />
            <span className="eyebrow">Serveur officiel</span>
            <h2>Rejoins le Discord d’Avenor</h2>
            <p className="lead" style={{ margin: '0 auto 2rem' }}>
              Annonces, rôp, entraide, créations : tout se passe sur le serveur. La Cérémonie d’Attribution du prochain événement y sera annoncée en premier.
            </p>
            {hasDiscord ? (
              <a href={site.discordUrl} className="discord-btn" target="_blank" rel="noreferrer">
                <DiscordIcon />
                Rejoindre le serveur
              </a>
            ) : (
              <p className="admin-note" style={{ display: 'inline-block', maxWidth: '52ch' }}>
                <strong>Lien Discord à configurer.</strong> Définissez la variable d’environnement <code>VITE_DISCORD_URL</code> avec
                l’invitation de votre serveur pour activer ce bouton (voir <code>.env.example</code>).
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Ce qui t’attend"
            title="La vie du royaume"
            text="Quatre piliers font battre le cœur de la communauté d’Avenor."
          />
          <div className="grid grid--2">
            {pillars.map((pillar, i) => (
              <article key={pillar.title} className="card reveal" style={{ '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)', '--reveal-delay': `${i * 80}ms` }}>
                <span className="card__title">{pillar.title}</span>
                <p className="card__text">{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="cta-panel reveal" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Pas encore sûr de ta voie ?</h2>
            <p className="lead" style={{ margin: '0 auto 1.8rem' }}>
              Explore d’abord les guildes et les magies : ton affinité te choisira peut-être en chemin.
            </p>
            <div className="hero__actions" style={{ marginBottom: 0 }}>
              <Link to="/guildes" className="btn btn--primary">
                Voir les guildes
              </Link>
              <Link to="/magies" className="btn btn--ghost">
                Explorer les magies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
