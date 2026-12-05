import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks, site } from '../../data/site'
import { useScrolled } from '../../hooks/useContent'
import { BurgerIcon, CloseIcon, CloverGlyph } from '../effects/Glyphs'
import SteamMenu from './SteamMenu'

export default function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="brand" aria-label={`${site.name} — accueil`}>
            <CloverGlyph />
            <span className="brand__name">
              BLACK CLOVER <em>AVENOR</em>
            </span>
          </Link>

          <nav className="nav" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <SteamMenu />

          <button
            type="button"
            className="header__burger"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <BurgerIcon />}
          </button>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu de navigation">
          <button type="button" className="mobile-menu__close" aria-label="Fermer le menu" onClick={() => setOpen(false)}>
            <CloseIcon className="mobile-menu__close-icon" />
          </button>
          <nav className="mobile-menu__links" aria-label="Navigation mobile">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => (isActive ? 'is-active' : '')}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="mobile-menu__auth">
              <SteamMenu />
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
