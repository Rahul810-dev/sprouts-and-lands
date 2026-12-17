import { useEffect, useState } from 'react'
import Logo from './Logo'
import { Leaf } from './Icons'
import './Navbar.css'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Companions', href: '#companions' },
  { label: 'Features', href: '#features' },
  { label: 'World', href: '#world' },
  { label: 'Gallery', href: '#gallery' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 860 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__bar">
        <a className="nav__logo" href="#top" onClick={close} aria-label="Sprouts and Lands home">
          <Logo compact />
        </a>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">
              <Leaf className="nav__leaf" />
              {l.label}
            </a>
          ))}
          <a href="#booking" className="sl-btn sl-btn--primary nav__cta">Pre-book Free</a>
        </nav>

        <button
          type="button"
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div id="nav-menu" className="nav__menu" aria-hidden={!open}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav__menu-link" onClick={close} tabIndex={open ? 0 : -1}>
            <Leaf className="nav__leaf" />
            {l.label}
          </a>
        ))}
        <a href="#booking" className="sl-btn sl-btn--primary" onClick={close} tabIndex={open ? 0 : -1}>
          Pre-book Free
        </a>
      </div>
    </header>
  )
}
