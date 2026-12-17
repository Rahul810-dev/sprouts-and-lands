import { Leaf, Flower } from './Icons'
import './About.css'

const PROMISES = ['Tend tiny sprouts', 'Follow winding paths', 'Meet the whole crew', 'Bring meadows to life']

export default function About() {
  return (
    <section id="about" className="about sl-section" aria-labelledby="about-title">
      <Leaf className="about__deco about__deco--1 sl-float" />
      <Flower className="about__deco about__deco--2 sl-float" />

      <div className="sl-container about__layout">
        <div className="about__story">
          <p className="about__eyebrow">A gentle little adventure</p>
          <h2 id="about-title" className="sl-heading">A world that grows with you</h2>
          <p className="about__intro">
            Sprouts and Lands is a cozy, whimsical pixel-art adventure where tiny sprouts hold big
            magic. Join a cheerful crew of five colorful companions as you explore sunlit hills,
            tend glowing seedlings, befriend the forest, and bring life back to quiet meadows.
          </p>
          <ul className="about__promises" aria-label="Things to discover">
            {PROMISES.map((promise) => (
              <li key={promise}><Leaf aria-hidden="true" />{promise}</li>
            ))}
          </ul>
          <a className="sl-btn sl-btn--primary about__link" href="#features">Explore the game</a>
        </div>

        <figure className="about__scene sl-leaf-border">
          <img
            src="/artwork/promo/frame-02.webp"
            alt="The five colorful companions exploring a green meadow together"
            loading="lazy"
            width="1344"
            height="756"
          />
          <figcaption><Flower aria-hidden="true" /> Small steps make a greener world</figcaption>
        </figure>
      </div>
    </section>
  )
}
