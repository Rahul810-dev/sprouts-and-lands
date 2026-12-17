import { Flower, Leaf } from './Icons'
import './Features.css'

const FEATURES = [
  {
    number: '01',
    title: 'Whimsical Pixel World',
    text: 'Wander through hand-crafted hills, winding paths, leafy trees and mushrooms, from bright mornings to starry twilights.',
    image: '/artwork/environments/environment-01.webp',
    alt: 'A sunny pixel-art meadow with a winding stream and an old tree',
    color: 'meadow',
  },
  {
    number: '02',
    title: 'Charming Companion Cast',
    text: 'Bring Pink, Light Blue, Black, Yellow and Rainbow along for the little discoveries that make each outing special.',
    image: '/artwork/promo/frame-04.webp',
    alt: 'All five colorful companions setting off together along a path',
    color: 'friends',
  },
  {
    number: '03',
    title: 'Grow & Nurture',
    text: 'Plant, water and care for tiny shoots as they blossom into lush groves and lively scenery.',
    image: '/artwork/environments/environment-03.webp',
    alt: 'A green valley filled with garden beds, a stream and a windmill',
    color: 'growth',
  },
  {
    number: '04',
    title: 'Relaxed Exploration',
    text: 'Roam at your own pace through peaceful valleys, streams and open trails, looking for hidden wonders.',
    image: '/artwork/environments/environment-04.webp',
    alt: 'A quiet pixel-art lake at twilight with a small wooden boat',
    color: 'explore',
  },
]

export default function Features() {
  return (
    <section id="features" className="features sl-section" aria-labelledby="features-title">
      <div className="sl-container">
        <header className="features__header">
          <p className="features__eyebrow"><Leaf aria-hidden="true" /> Little things to love</p>
          <h2 id="features-title" className="sl-title-panel">A cozy world, your way</h2>
          <p className="features__intro">Take your time, follow your curiosity, and see what begins to bloom.</p>
        </header>

        <div className="features__grid">
          {FEATURES.map((feature) => (
            <article className={`features__card features__card--${feature.color} sl-card`} key={feature.title}>
              <div className="features__image-wrap">
                <img src={feature.image} alt={feature.alt} loading="lazy" width="1344" height="756" />
                <span className="features__number">{feature.number}</span>
              </div>
              <div className="features__copy">
                <Flower className="features__flower" aria-hidden="true" />
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
