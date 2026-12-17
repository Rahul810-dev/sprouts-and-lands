import { ASSETS } from '../assets'
import Logo from './Logo'
import { Leaf, Flower } from './Icons'
import './Hero.css'

/* Pixel-art style fallback landscape, shown until ASSETS.heroArt is set. */
function FallbackScene() {
  const tree = (x, y, s = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="0" width="8" height="28" fill="#7a5230" />
      <rect x="-24" y="-24" width="48" height="28" fill="#3f8a4a" />
      <rect x="-16" y="-40" width="32" height="20" fill="#4f9d56" />
      <rect x="-8" y="-52" width="16" height="14" fill="#63b36a" />
    </g>
  )
  const flower = (x, y, c) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="6" height="6" fill={c} />
      <rect x={x + 2} y={y + 6} width="2" height="8" fill="#3f8a4a" />
    </g>
  )
  return (
    <svg className="hero__scene" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" role="img" aria-label="Pixel-art meadow with hills, trees and a river">
      <rect width="960" height="540" fill="#bfe3f2" />
      <rect y="120" width="960" height="140" fill="#d3eef7" />
      <rect y="220" width="960" height="120" fill="#e8f6ee" />
      <rect x="760" y="50" width="56" height="56" fill="#f7d774" />
      <rect x="768" y="42" width="40" height="8" fill="#f7d774" />
      <g fill="#fff">
        <rect x="120" y="70" width="110" height="22" /><rect x="144" y="54" width="62" height="18" />
        <rect x="470" y="110" width="130" height="22" /><rect x="498" y="94" width="70" height="18" />
      </g>
      <polygon points="0,330 140,230 280,310 420,210 600,320 760,230 960,320 960,540 0,540" fill="#8cc9a0" />
      <polygon points="0,380 180,300 360,370 560,290 760,370 960,310 960,540 0,540" fill="#6fb36f" />
      <rect y="400" width="960" height="140" fill="#58a25a" />
      <polygon points="330,540 400,400 470,400 560,540" fill="#7ac6e6" />
      <polygon points="420,540 430,400 450,400 480,540" fill="#a8dff2" opacity="0.7" />
      {tree(690, 360, 1.3)}{tree(800, 390, 1.6)}{tree(880, 350, 1.1)}{tree(250, 380, 1.2)}{tree(120, 400, 1.5)}
      <rect y="470" width="960" height="70" fill="#4a914d" />
      {[
        [60, 480, '#f4b6c2'], [150, 500, '#f7d774'], [240, 485, '#fff'], [620, 490, '#f4b6c2'],
        [700, 505, '#f7d774'], [790, 480, '#fff'], [880, 500, '#f4b6c2'], [560, 510, '#f7d774'],
      ].map(([x, y, c]) => flower(x, y, c))}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__art">
        {ASSETS.heroArt ? (
          <img className="hero__img" src={ASSETS.heroArt} alt="Sprouts and Lands pixel-art landscape" />
        ) : (
          <FallbackScene />
        )}
        <div className="hero__fade" />
      </div>

      <Leaf className="hero__deco hero__deco--1 sl-float" />
      <Flower className="hero__deco hero__deco--2 sl-float" />
      <Leaf className="hero__deco hero__deco--3 sl-float" />

      <div className="sl-container hero__inner">
        <div className="hero__panel sl-leaf-border">
          <Logo className="hero__logo" />
          <h1 id="hero-title" className="hero__title">A little magic grows here</h1>
          <p className="hero__text">
            A cozy pixel adventure where you befriend adorable companions, grow life across the land,
            and discover a gentle, magical world at your own pace.
          </p>
          <div className="hero__cta">
            <a href="#booking" className="sl-btn sl-btn--primary">Pre-book Free</a>
            {/* No official trailer supplied: Watch Trailer leads to the gameplay gallery. */}
            <a href="#gallery" className="sl-btn sl-btn--secondary">Watch Trailer</a>
          </div>
        </div>
      </div>
    </section>
  )
}