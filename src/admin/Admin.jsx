import { LockIcon } from '../components/effects/Glyphs'
import { PageHead } from '../components/ui'
import { useReveal } from '../hooks/useContent'

/**
 * Espace administrateur — ARCHITECTURE PRÉPARÉE, NON FONCTIONNELLE.
 *
 * Ce que cette page fait déjà :
 *  - fournit la route protégée (/administration) où brancher l'interface,
 *  - liste les ressources à gérer (actualités, personnages, guildes, magies,
 *    grimoires, contenus du site),
 *  - documente le seam d'API (src/services/contentService.js + VITE_API_URL).
 *
 * Ce qui manque pour qu'elle soit réellement opérationnelle :
 *  1. une authentification réelle (backend + sessions/tokens),
 *  2. un stockage persistant (API ou base de données) derrière VITE_API_URL,
 *  3. les endpoints d'écriture (POST/PUT/DELETE) correspondants.
 *
 * Aucun formulaire de connexion n'est volontairement affiché : simuler une
 * authentification côté client serait trompeur et non sécurisé.
 */

const resources = [
  'Actualités',
  'Personnages',
  'Guildes',
  'Types de magie',
  'Grimoires',
  'Contenus du site (textes, accueil, univers)',
]

export default function Admin() {
  const revealRef = useReveal()

  return (
    <div className="page" ref={revealRef}>
      <PageHead
        eyebrow="Espace administrateur"
        title="Administration — architecture prête"
        text="La route et l'architecture sont préparées pour accueillir un espace de gestion sécurisé. Aucune authentification n'est encore connectée : cette page n'est pas fonctionnelle tant qu'un backend n'est pas branché."
      />

      <section className="section section--tight">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="admin-note reveal">
            <strong>État actuel :</strong> aucune authentification et aucun stockage persistant ne sont opérationnels. Pour des
            raisons de sécurité, aucun formulaire de connexion factice n'est affiché — connecter un vrai backend est le
            prérequis de cet espace.
          </div>

          <div className="detail-section reveal" style={{ marginTop: '2.5rem' }}>
            <h3>Ressources prévues pour la gestion</h3>
            <div className="feature-grid">
              {resources.map((r) => (
                <span key={r} className="feature-item">
                  <LockIcon />
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-section reveal">
            <h3>Architecture en place</h3>
            <p className="card__text" style={{ fontSize: '1rem' }}>
              Toutes les pages passent par la couche <code>src/services/contentService.js</code> : il suffit de renseigner la
              variable <code>VITE_API_URL</code> pour que les contenus soient servis par une API au lieu des données locales de{' '}
              <code>src/data/</code>, sans modifier les pages ni les composants.
            </p>
            <p className="card__text" style={{ fontSize: '1rem' }}>
              Étapes restantes : backend d'authentification (sessions ou tokens), stockage persistant (API + base de données),
              endpoints d'écriture sécurisés par rôle, puis interface d'édition branchée sur ces endpoints.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
