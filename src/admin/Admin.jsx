import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { apiFetch } from '../services/api'
import { PageHead, StateBlock } from '../components/ui'
import { SteamIcon } from '../components/effects/Glyphs'

const STATUS_LABELS = {
  pending: { label: 'En attente', tagClass: 'tag--gold' },
  accepted: { label: 'Acceptée', tagClass: 'tag--gold' },
  refused: { label: 'Refusée', tagClass: 'tag--red' },
}

function CandidatureRow({ item, onDecision, busy }) {
  const [open, setOpen] = useState(false)
  const status = STATUS_LABELS[item.status]

  return (
    <article className="card admin-cand reveal" style={{ '--card-accent': 'var(--gold)', '--card-accent-glow': 'var(--gold-glow)' }}>
      <button type="button" className="admin-cand__head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <div className="admin-cand__id">
          {item.player?.avatar ? (
            <img src={item.player.avatar} alt="" className="steam-chip__avatar" />
          ) : (
            <span className="steam-chip__avatar steam-chip__avatar--fallback">{item.pseudo_rp.charAt(0)}</span>
          )}
          <span>
            <strong>{item.pseudo_rp}</strong>
            <span className="muted" style={{ display: 'block', fontSize: '0.8rem' }}>
              {item.player?.name ?? 'Pseudo Steam indisponible'} — {item.age} ans
            </span>
          </span>
        </div>
        <div className="admin-cand__meta">
          <span className={`tag ${status.tagClass}`}>{status.label}</span>
          <span className="muted" style={{ fontSize: '0.78rem' }}>
            {new Date(item.created_at).toLocaleDateString('fr-FR')}
          </span>
        </div>
      </button>

      {open && (
        <div className="admin-cand__body">
          <section className="detail-section">
            <h3>Expérience RP</h3>
            <p className="card__text" style={{ whiteSpace: 'pre-wrap' }}>{item.experience}</p>
          </section>
          <section className="detail-section">
            <h3>Disponibilités</h3>
            <p className="card__text">{item.disponibilites}</p>
          </section>
          <section className="detail-section">
            <h3>Motivation</h3>
            <p className="card__text" style={{ whiteSpace: 'pre-wrap' }}>{item.motivation}</p>
          </section>
          <section className="detail-section" style={{ marginBottom: '1rem' }}>
            <h3>Compte Steam</h3>
            <p className="card__text">
              <code style={{ color: 'var(--gold)' }}>{item.steamid}</code>{' '}
              <a href={`https://steamcommunity.com/profiles/${item.steamid}`} target="_blank" rel="noreferrer" style={{ fontSize: '0.85rem' }}>
                ouvrir le profil <SteamIcon />
              </a>
            </p>
          </section>

          <div className="admin-cand__actions">
            <button type="button" className="btn btn--gold" disabled={busy} onClick={() => onDecision(item.id, 'accepted')}>
              Accepter
            </button>
            <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => onDecision(item.id, 'refused')}>
              Refuser
            </button>
            {item.status !== 'pending' && (
              <button type="button" className="btn btn--ghost" disabled={busy} onClick={() => onDecision(item.id, 'pending')}>
                Remettre en attente
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export default function Admin() {
  const { user, loading: authLoading, isAdmin } = useAuth()
  const [candidatures, setCandidatures] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const load = useCallback(() => {
    setError(null)
    apiFetch('/api/candidatures')
      .then((data) => setCandidatures(data.candidatures))
      .catch((err) => setError(err))
  }, [])

  useEffect(() => {
    if (authLoading || !isAdmin) return
    load()
  }, [authLoading, isAdmin, load])

  if (authLoading) {
    return (
      <div className="page container section">
        <StateBlock variant="loading" />
      </div>
    )
  }
  if (!user) {
    return <Navigate to="/connexion?erreur=auth&from=/administration" replace />
  }
  if (!isAdmin) {
    return (
      <div className="page container section" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <StateBlock
          variant="error"
          text="Ton compte Steam n’a pas les droits d’administration du site. Si tu es membre du staff, ton SteamID64 doit être ajouté à ADMIN_STEAMIDS par l’hébergeur du site."
        />
        <Link to="/" className="btn btn--ghost" style={{ marginTop: '1rem' }}>
          Retour à l’accueil
        </Link>
      </div>
    )
  }

  async function decide(id, status) {
    setBusy(true)
    setError(null)
    try {
      await apiFetch(`/api/candidatures/${id}`, { method: 'PATCH', body: { status } })
      load()
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  const pending = candidatures?.filter((c) => c.status === 'pending').length ?? 0

  return (
    <div className="page">
      <PageHead
        eyebrow="Administration"
        title="Console du staff"
        text="Candidatures et whitelist du serveur. Chaque décision est immédiatement visible par le joueur sur son profil."
      />

      <section className="section section--tight">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="toolbar" style={{ marginBottom: '1.5rem' }}>
            <p className="results-count" style={{ width: 'auto' }}>
              {candidatures ? `${candidatures.length} dossier(s) — ${pending} en attente` : ''}
            </p>
            <button type="button" className="chip" onClick={load}>
              Rafraîchir
            </button>
          </div>

          {error && <StateBlock variant="error" text={error.message} onRetry={load} />}
          {!error && !candidatures && <StateBlock variant="loading" />}
          {!error && candidatures && candidatures.length === 0 && (
            <StateBlock variant="empty" text="Aucune candidature pour le moment." />
          )}

          <div className="grid" style={{ gap: '1rem' }}>
            {candidatures?.map((item) => (
              <CandidatureRow key={item.id} item={item} onDecision={decide} busy={busy} />
            ))}
          </div>

          <div className="admin-note reveal" style={{ marginTop: '2.5rem' }}>
            <strong>Prochaines évolutions :</strong> l’édition des contenus du site (actualités, personnages, guildes, magies,
            grimoires) nécessite les endpoints d’écriture correspondants côté API — l’architecture contentService est déjà
            prête à les consommer.
          </div>
        </div>
      </section>
    </div>
  )
}
