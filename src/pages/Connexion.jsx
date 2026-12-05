import { Link, useSearchParams } from 'react-router-dom'
import { steamLoginUrl } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { SteamIcon, CloverGlyph } from '../components/effects/Glyphs'
import Particles from '../components/effects/Particles'

const ERRORS = {
  verification: 'Steam n’a pas pu valider la connexion. Réessaie.',
  session: 'Erreur de session. Réessaie dans un instant.',
  reseau: 'Steam est injoignable depuis le serveur. Réessaie plus tard.',
  auth: 'Connecte-toi avec Steam pour accéder à cette page.',
}

export default function Connexion() {
  const { user } = useAuth()
  const [params] = useSearchParams()
  const erreur = params.get('erreur')
  const from = params.get('from')

  return (
    <div className="page">
      <section className="auth-page section">
        <Particles density={30} />
        <div className="auth-panel">
          <span className="eyebrow">Authentification</span>
          <h1>Connexion avec Steam</h1>
          <p className="lead" style={{ margin: '0 auto 2rem' }}>
            Connecte-toi avec ton compte Steam pour soumettre ta candidature, suivre son statut et accéder à ton profil de
            mage.
          </p>

          {erreur && ERRORS[erreur] && (
            <div className="admin-note" style={{ borderColor: 'rgba(194,47,69,.5)', background: 'rgba(194,47,69,.08)', marginBottom: '1.4rem' }}>
              <strong>Connexion impossible :</strong> {ERRORS[erreur]}
            </div>
          )}

          {user ? (
            <div>
              <p style={{ color: 'var(--gold)' }}>Déjà connecté en tant que {user.name ?? user.steamid}.</p>
              <Link to="/profil" className="btn btn--primary">
                Aller à mon profil
              </Link>
            </div>
          ) : (
            <a
              href={from ? `${steamLoginUrl()}?from=${encodeURIComponent(from)}` : steamLoginUrl()}
              className="discord-btn"
            >
              <SteamIcon />
              Se connecter via Steam
            </a>
          )}

          <p className="muted" style={{ fontSize: '0.82rem', marginTop: '2rem', maxWidth: '46ch' }}>
            Nous ne demandons jamais ton mot de passe Steam : l’authentification se fait directement sur les serveurs de
            Steam (OpenID). Le site ne reçoit que ton identifiant public.
          </p>

          <div style={{ marginTop: '2rem', opacity: 0.6 }}>
            <CloverGlyph />
          </div>
        </div>
      </section>
    </div>
  )
}
