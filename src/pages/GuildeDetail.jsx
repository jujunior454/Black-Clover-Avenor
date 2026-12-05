import { Link, useParams } from 'react-router-dom'
import { contentService } from '../services/contentService'
import { useContent, useReveal } from '../hooks/useContent'
import { getGuildeEmblem } from '../components/effects/Glyphs'
import { StateBlock } from '../components/ui'

export default function GuildeDetail() {
  const { id } = useParams()
  const { data, error, loading } = useContent(() => contentService.getGuilde(id))
  const revealRef = useReveal()

  if (loading) {
    return (
      <div className="page container section">
        <StateBlock variant="loading" />
      </div>
    )
  }
  if (error || !data) {
    return (
      <div className="page container section">
        <StateBlock
          variant="error"
          text="Cette guilde est introuvable dans les registres du Conclave."
          onRetry={() => window.location.assign('/guildes')}
        />
      </div>
    )
  }

  const Emblem = getGuildeEmblem(data.emblem)

  return (
    <div className="page" ref={revealRef}>
      <div className="container section" style={{ paddingTop: 'calc(var(--header-h) + 3rem)' }}>
        <Link to="/guildes" className="back-link">
          ← Toutes les guildes
        </Link>

        <div className="detail-hero">
          <div className="detail-hero__art" style={{ '--card-accent': data.accent, '--card-accent-glow': data.accent }}>
            <Emblem />
          </div>
          <div>
            <div className="detail-meta" style={{ marginBottom: '0.8rem' }}>
              <span className="tag" style={{ '--tag-color': data.accent }}>{data.founded}</span>
              <span className="tag tag--gold">{data.membersCount} membres</span>
            </div>
            <h1>{data.name}</h1>
            <p className="lead" style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)' }}>
              « {data.motto} »
            </p>
            <p>{data.description}</p>
          </div>
        </div>

        <div className="grid grid--2">
          <section className="detail-section reveal" style={{ '--card-accent': data.accent }}>
            <h3>Valeurs</h3>
            <div className="member-row">
              {data.values.map((v) => (
                <span key={v} className="tag" style={{ '--tag-color': data.accent }}>{v}</span>
              ))}
            </div>
            <h3 style={{ marginTop: '2rem' }}>Capitaine</h3>
            <p className="card__text" style={{ fontSize: '1rem' }}>{data.leader}</p>
          </section>

          <section className="detail-section reveal">
            <h3>Membres connus</h3>
            {data.members.length === 0 ? (
              <p className="card__text">Les registres de cette guilde seront complétés prochainement.</p>
            ) : (
              <ul className="stat-list">
                {data.members.map((member) => (
                  <li key={member.name} style={{ gridTemplateColumns: '1fr auto', alignItems: 'start' }}>
                    <span>
                      <strong style={{ color: 'var(--ink)' }}>{member.name}</strong>
                      <br />
                      <span className="muted" style={{ fontSize: '0.82rem' }}>
                        {member.role} — {member.magic}
                      </span>
                    </span>
                    <span className="tag tag--muted">Registre</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
