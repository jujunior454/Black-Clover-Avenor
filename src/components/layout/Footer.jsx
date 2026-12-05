import { Link } from 'react-router-dom'
import { navLinks, site } from '../../data/site'
import { CloverGlyph } from '../effects/Glyphs'

const resourceLinks = [
  { to: '/grimoires', label: 'Grimoires' },
  { to: '/magies', label: 'Magies' },
  { to: '/guildes', label: 'Guildes' },
  { to: '/personnages', label: 'Personnages' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="brand">
              <CloverGlyph />
              <span className="brand__name">
                BLACK CLOVER <em>AVENOR</em>
              </span>
            </Link>
            <p style={{ marginTop: '1rem' }}>{site.description}</p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul>
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Ressources</h4>
            <ul>
              {resourceLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Communauté</h4>
            <ul>
              <li>
                <Link to="/communaute">Rejoindre le Discord</Link>
              </li>
              <li>
                <Link to="/actualites">Actualités</Link>
              </li>
              <li>
                <Link to="/administration">Espace administrateur</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.name} — Projet communautaire non affilié aux détenteurs de la licence Black Clover.
          </span>
          <span>La magie forge les légendes.</span>
        </div>
      </div>
    </footer>
  )
}
