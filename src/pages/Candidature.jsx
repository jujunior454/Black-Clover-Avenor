import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { apiFetch, ApiError } from '../services/api'
import { PageHead, StateBlock } from '../components/ui'

const INITIAL = { pseudoRp: '', age: '', experience: '', disponibilites: '', motivation: '' }

export default function Candidature() {
  const { user, loading: authLoading } = useAuth()
  const [form, setForm] = useState(INITIAL)
  const [fields, setFields] = useState({})
  const [existing, setExisting] = useState(null)
  const [checking, setChecking] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (authLoading || !user) return
    let alive = true
    apiFetch('/api/candidatures/me')
      .then((data) => {
        if (alive) setExisting(data.candidature)
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setChecking(false)
      })
    return () => {
      alive = false
    }
  }, [user, authLoading])

  if (authLoading || checking) {
    return (
      <div className="page container section">
        <StateBlock variant="loading" />
      </div>
    )
  }
  if (!user) {
    return <Navigate to="/connexion?erreur=auth&from=/candidature" replace />
  }

  const blocked = existing && existing.status === 'pending'
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    setFields({})
    try {
      const data = await apiFetch('/api/candidatures', { method: 'POST', body: form })
      setSuccess(data.candidature)
      setExisting(data.candidature)
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err)
        if (err.fields) setFields(err.fields)
        if (err.status === 409 && err.candidature !== undefined) setExisting(null)
      } else {
        setError(new ApiError('Erreur réseau. Réessaie.', 0))
      }
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (key) => `input ${fields[key] ? 'input--error' : ''}`

  if (success) {
    return (
      <div className="page container section" style={{ maxWidth: '760px', textAlign: 'center' }}>
        <span className="eyebrow">Candidature envoyée</span>
        <h1>Le grimoire est scellé</h1>
        <p className="lead" style={{ margin: '0 auto 2rem' }}>
          Ta candidature a bien été transmise au staff d’Avenor. Tu peux suivre son statut depuis ton profil.
        </p>
        <Link to="/profil" className="btn btn--primary">
          Voir le statut
        </Link>
      </div>
    )
  }

  return (
    <div className="page">
      <PageHead
        eyebrow="Candidature / Whitelist"
        title="Rejoindre le serveur"
        text="Remplis ce formulaire pour soumettre ta candidature au staff du serveur GMod Black Clover RP. Ton compte Steam est rattaché automatiquement."
      />

      <section className="section section--tight">
        <div className="container" style={{ maxWidth: '760px' }}>
          {blocked && (
            <div className="admin-note reveal" style={{ marginBottom: '1.5rem' }}>
              <strong>Candidature déjà en cours.</strong> Ton dossier est en cours d’examen — consulte son statut sur ton{' '}
              <Link to="/profil">profil</Link>.
            </div>
          )}

          {error && Object.keys(fields).length === 0 && (
            <div className="admin-note" style={{ borderColor: 'rgba(194,47,69,.5)', background: 'rgba(194,47,69,.08)', marginBottom: '1.5rem' }}>
              <strong>{error.message}</strong>
            </div>
          )}

          <form className="card reveal form" onSubmit={onSubmit} noValidate disabled={blocked}>
            <div className="form__row">
              <label className="form__field">
                <span>Pseudo RP</span>
                <input className={inputClass('pseudoRp')} value={form.pseudoRp} onChange={set('pseudoRp')} placeholder="Ton nom de mage" disabled={blocked} maxLength={64} />
                {fields.pseudoRp && <em className="form__error">{fields.pseudoRp}</em>}
              </label>
              <label className="form__field form__field--small">
                <span>Âge</span>
                <input className={inputClass('age')} value={form.age} onChange={set('age')} placeholder="18" inputMode="numeric" disabled={blocked} maxLength={3} />
                {fields.age && <em className="form__error">{fields.age}</em>}
              </label>
            </div>

            <label className="form__field">
              <span>Expérience RP</span>
              <textarea
                className={inputClass('experience')}
                value={form.experience}
                onChange={set('experience')}
                rows={4}
                placeholder="Tes serveurs précédents, ton vécu RP, tes spécialités…"
                disabled={blocked}
                maxLength={2000}
              />
              {fields.experience && <em className="form__error">{fields.experience}</em>}
            </label>

            <label className="form__field">
              <span>Disponibilités</span>
              <input
                className={inputClass('disponibilites')}
                value={form.disponibilites}
                onChange={set('disponibilites')}
                placeholder="Ex. : soirs en semaine, week-ends"
                disabled={blocked}
                maxLength={500}
              />
              {fields.disponibilites && <em className="form__error">{fields.disponibilites}</em>}
            </label>

            <label className="form__field">
              <span>Motivation</span>
              <textarea
                className={inputClass('motivation')}
                value={form.motivation}
                onChange={set('motivation')}
                rows={6}
                placeholder="Pourquoi Avenor ? Ton projet de personnage, ce que tu veux apporter au serveur…"
                disabled={blocked}
                maxLength={4000}
              />
              {fields.motivation && <em className="form__error">{fields.motivation}</em>}
            </label>

            <div className="form__meta">
              <span className="tag tag--muted">Compte Steam : {user.name ?? user.steamid}</span>
            </div>

            <button type="submit" className="btn btn--gold" disabled={submitting || blocked}>
              {submitting ? 'Envoi…' : 'Envoyer ma candidature'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
