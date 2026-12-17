import { ASSETS } from '../assets'
import { Leaf, Flower } from './Icons'
import './About.css'

const CARDS = [
  { title: 'Whimsical Pixel World', text: 'A warm, hand-crafted world filled with charm and discovery.' },
  { title: 'Charming Companions', text: 'Befriend a lovable crew of unique companions, each with their own personality.' },
  { title: 'Grow & Nurture', text: 'Plant, water, and nurture sprouts to bring life and color to your land.' },
  { title: 'Relaxed Exploration', text: 'Roam at your own pace, find hidden corners, and uncover cozy surprises.' },
]

/* Pixel illustrations used until official art is set in ASSETS.aboutCards. */
function Art({ index }) {
  const p = { viewBox: '0 0 64 48', shapeRendering: 'crispEdges', role: 'img', 'aria-hidden': true }
  switch (index) {
    case 0:
      return (
        <svg {...p}><rect width="64" height="48" fill="#bfe3f2" />
          <polygon points="0,34 18,18 34,32 48,16 64,30 64,48 0,48" fill="#8cc9a0" />
          <rect y="36" width="64" height="12" fill="#58a25a" />
          <rect x="44" y="6" width="8" height="8" fill="#f7d774" /></svg>
      )
    case 1:
      return (
        <svg {...p}><rect width="64" height="48" fill="#fde9ee" />
          <rect x="14" y="14" width="16" height="20" fill="#f4b6c2" /><rect x="18" y="20" width="3" height="3" fill="#2b3a2c" /><rect x="25" y="20" width="3" height="3" fill="#2b3a2c" />
          <rect x="36" y="18" width="16" height="16" fill="#a8d5a2" /><rect x="40" y="23" width="3" height="3" fill="#2b3a2c" /><rect x="46" y="23" width="3" height="3" fill="#2b3a2c" />
          <rect y="38" width="64" height="10" fill="#58a25a" /></svg>
      )
    case 2:
      return (
        <svg {...p}><rect width="64" height="48" fill="#e3f1dc" />
          <rect y="34" width="64" height="14" fill="#8a6038" />
          <rect x="30" y="20" width="4" height="14" fill="#3f8a4a" />
          <rect x="20" y="14" width="12" height="8" fill="#63b36a" /><rect x="34" y="10" width="12" height="8" fill="#4f9d56" />
          <rect x="48" y="8" width="4" height="8" fill="#bfe3f2" /></svg>
      )
    default:
      return (
        <svg {...p}><rect width="64" height="48" fill="#fff3c9" />
          <rect y="36" width="64" height="12" fill="#6fb36f" />
          <rect x="26" y="14" width="12" height="22" fill="#7a5230" /><rect x="20" y="6" width="24" height="12" fill="#4f9d56" />
          <rect x="6" y="30" width="6" height="6" fill="#f4b6c2" /><rect x="52" y="28" width="6" height="6" fill="#f7d774" /></svg>
      )
  }
}

export default function About() {
  return (
    <section id="about" className="about sl-section" aria-labelledby="about-title">
      <Leaf className="about__deco about__deco--1 sl-float" />
      <Flower className="about__deco about__deco--2 sl-float" />
      <Leaf className="about__deco about__deco--3 sl-float" />

      <div className="sl-container">
        <header className="about__head">
          <h2 id="about-title" className="sl-title-panel">About the Game</h2>
          <p className="about__intro">
            Sprouts and Lands is a cozy life adventure that blends gentle farming, companionship, and
            exploration in a hand-crafted pixel world full of small wonders.
          </p>
        </header>

        <ul className="about__grid">
          {CARDS.map((c, i) => (
            <li key={c.title} className="about__card sl-card">
              <div className="about__art">
                {ASSETS.aboutCards[i] ? <img src={ASSETS.aboutCards[i]} alt="" loading="lazy" /> : <Art index={i} />}
              </div>
              <Leaf className="about__corner about__corner--l" />
              <Flower className="about__corner about__corner--r" />
              <h3 className="about__title">{c.title}</h3>
              <p className="about__text">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}