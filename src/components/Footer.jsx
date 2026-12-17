import { ASSETS } from '../assets'
import { Leaf, Flower } from './Icons'
import './Footer.css'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Companions', href: '#companions' },
  { label: 'Features', href: '#features' },
  { label: 'World', href: '#world' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pre-book Free', href: '#booking' },
]

// Placeholders only: no real URLs until the studio supplies them.
const SOCIALS = [
  { label: 'Discord', glyph: 'D' },
  { label: 'X / Twitter', glyph: 'X' },
  { label: 'YouTube', glyph: 'Y' },
  { label: 'Instagram', glyph: 'I' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <Leaf className="footer__deco footer__deco--1 sl-float" />
      <Flower className="footer__deco footer__deco--2 sl-float" />
      <Leaf className="footer__deco footer__deco--3 sl-float" />

      <div className="sl-container footer__grid">
        <div className="footer__brand">
          {ASSETS.logo ? (
            <img className="footer__logo" src={ASSETS.logo} alt="Sprouts and Lands" />
          ) : (
            <Leaf className="footer__logo-leaf" />
          )}
          <h2 className="footer__title">Sprouts and Lands</h2>
          <p className="footer__dev">Developer: Mosslight Studio</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <h3 className="footer__head">Explore</h3>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="footer__social">
          <h3 className="footer__head">Follow Us</h3>
          <ul className="footer__icons">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                {/* TODO: replace with the real link when available */}
                <span className="footer__icon" role="img" aria-label={`${s.label} (link coming soon)`} title={`${s.label} - coming soon`}>
                  {s.glyph}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="footer__copy">© 2027 Mosslight Studio. All rights reserved.</p>
    </footer>
  )
}
