import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { steamLoginUrl } from '../../services/api'
import { SteamIcon, ChevronIcon } from '../effects/Glyphs'

export default function SteamMenu() {
  const { user, loading, isAdmin, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  if (loading) {
    return <span className="steam-chip steam-chip--ghost" aria-hidden="true">…</span>
  }

  if (!user) {
    return (
      <a href={steamLoginUrl()} className="btn btn--primary header__cta">
        <SteamIcon />
        Connexion Steam
      </a>
    )
  }

  return (
    <div className="steam-menu" ref={ref}>
      <button
        type="button"
        className="steam-chip"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {user.avatar ? (
          <img src={user.avatar} alt="" className="steam-chip__avatar" />
        ) : (
          <span className="steam-chip__avatar steam-chip__avatar--fallback">{(user.name ?? 'A').charAt(0)}</span>
        )}
        <span className="steam-chip__name">{user.name ?? `Steam ${user.steamid.slice(-5)}`}</span>
        <ChevronIcon className="steam-chip__chevron" />
      </button>
      {open && (
        <div className="steam-menu__dropdown" role="menu">
          <Link to="/profil" role="menuitem" onClick={() => setOpen(false)}>
            Mon profil
          </Link>
          <Link to="/candidature" role="menuitem" onClick={() => setOpen(false)}>
            Ma candidature
          </Link>
          {isAdmin && (
            <Link to="/administration" role="menuitem" onClick={() => setOpen(false)}>
              Administration
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false)
              logout()
            }}
          >
            Déconnexion
          </button>
        </div>
      )}
    </div>
  )
}
