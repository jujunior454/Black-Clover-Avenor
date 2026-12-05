import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { apiFetch } from '../services/api'
import { PageHead, StateBlock } from '../components/ui'
import { CloverGlyph, SteamIcon } from '../components/effects/Glyphs'

const STATUS_LABELS = {
  pending: { label: 'En cours d’examen', tagClass: 'tag--gold' },
  accepted: { label: 'Acceptée — bienvenue à Avenor !', tagClass: 'tag--gold' },
  refused: { label: 'Refusée', tagClass: 'tag--red' },
}

export default function Profil() {
  const { user, loading: authLoading } = useAuth()
  const [candidature, setCandidature] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (authLoading || !user) return
    let alive = true
    apiFetch('/api/candidatures/me')
      .then((data) => {
        if (alive) setCandidature(data.candidature)
      })
      .catch((err) => {
        if (alive) setError(err)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [user, authLoading])

  if (authLoading) {
    return (
      <div className="page container section">
        <StateBlock variant="loading" />
      </div>
    )
  }
  if (!user) {
    return <Navigate to="/connexion?erreur=auth&from=/profil" replace />
  }

  const status = candidature ? STATUS_LABELS[candidature.status] : null

  return (
    <div className="page">
      <PageHead eyebrow="Espace joueur" title="Mon profil" text="Ton identité de mage sur le royaume d’Avenor." />

      <section className="section section--tight">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="card reveal" style={{ '--card-accent': 'var(--violet)', '--card-accent-glow': 'var(--violet-glow)' }}>
            <div className="detail-hero" style={{ gridTemplateColumns: '96px 1fr', gap: '1.5rem', marginBottom: 0 }}>
              <div className="detail-hero__art" style={{ aspectRatio: '1', borderRadius: 'var(--radius-m)' }}>
                {user.avatar ? (
                  <img src={user.avatar} alt="" style={{ borderRadius: 'inherit', width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--violet)' }} aria-hidden="true">
                    {(user.name ?? 'A').charAt(0)}
                  </span>
                )}
              </div>
              <div>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{user.name ?? `Mage ${user.steamid.slice(-5)}`}</h2>
                <div className="detail-meta" style={{ margin: '0.4rem 0 0.8rem' }}>
                  <span className={`tag ${user.role === 'admin' ? 'tag--red' : 'tag--muted'}`}>
                    {user.role === 'admin' ? 'Administrateur' : 'Mage'}
                  </span>
                  {user.createdAt && <span className="tag tag--muted">Membre depuis {new Date(user.createdAt).toLocaleDateString('fr-FR')}</span>}
                </div>
                <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>
                  SteamID64 : <code style={{ color: 'var(--gold)' }}>{user.steamid}</code>
                </p>
                <a
                  href={`https://steamcommunity.com/profiles/${user.steamid}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--ghost"
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
                >
                  Voir mon profil Steam
                </a>
              </div>
            </div>
          </div>

          <div className="card reveal" style={{ marginTop: '1.5rem', '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)' }}>
            <span className="card__title">Candidature / Whitelist</span>
            {loading && <StateBlock variant="loading" />}
            {!loading && error && <StateBlock variant="error" text={error.message} />}
            {!loading && !error && !candidature && (
              <div>
                <p className="card__text">Tu n’as pas encore soumis de candidature pour rejoindre le serveur.</p>
                <Link to="/candidature" className="btn btn--gold" style={{ marginTop: '1rem' }}>
                  Soumettre ma candidature
                </Link>
              </div>
            )}
            {!loading && !error && candidature && (
              <div>
                <div className="detail-meta" style={{ margin: '0.6rem 0 1rem' }}>
                  <span className={`tag ${status.tagClass}`}>{status.label}</span>
                  <span className="tag tag--muted">Soumise le {new Date(candidature.createdAt ?? candidature.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
                {candidature.status === 'pending' && (
                  <p className="card__text">Ton dossier est entre les mains du staff. Reviens ici pour suivre son statut.</p>
                )}
                {candidature.admin_note && (
                  <div className="detail-section" style={{ marginTop: '1rem', marginBottom: 0 }}>
                    <h3>Note du staff</h3>
                    <p className="card__text">{candidature.admin_note}</p>
                  </div>
                )}
                {candidature.status === 'refused' && (
                  <Link to="/candidature" className="btn btn--ghost" style={{ marginTop: '1rem' }}>
                    Soumettre une nouvelle candidature
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="reveal" style={{ textAlign: 'center', marginTop: '2.5rem', opacity: 0.7 }}>
            <span style={{ display: 'inline-block', width: 40, color: 'var(--violet)' }}>
              <CloverGlyph />
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
