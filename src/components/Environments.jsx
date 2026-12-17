import { useState } from 'react'
import { Leaf } from './Icons'
import './Environments.css'

const PLACES = [
  { name: 'Sunlit Meadow', mood: 'Morning light', text: 'Follow a clear stream past rolling green hills and the old tree at the heart of the meadow.', image: '/artwork/environments/environment-01.webp', alt: 'A bright meadow with a winding stream and a broad old tree' },
  { name: 'Lanternwood', mood: 'Starlit paths', text: 'Under the forest canopy, tiny lanterns and glowing mushrooms turn an evening stroll into a quiet wonder.', image: '/artwork/environments/environment-02.webp', alt: 'A moonlit forest path glowing with small lanterns and mushrooms' },
  { name: 'Garden Valley', mood: 'A day of tending', text: 'Meander between garden plots, little bridges and a windmill in a valley shaped for growing.', image: '/artwork/environments/environment-03.webp', alt: 'A cultivated valley with garden beds, a stream and a windmill' },
  { name: 'Moonlit Shore', mood: 'Twilight calm', text: 'Pause beside the still water, listen to the night settle, and watch the last light on the hills.', image: '/artwork/environments/environment-04.webp', alt: 'A calm lake beneath a twilight sky with a tree and wooden dock' },
]

export default function Environments() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePlace = PLACES[activeIndex]

  return (
    <section id="world" className="environments sl-section" aria-labelledby="world-title">
      <div className="sl-container">
        <header className="environments__header">
          <p className="environments__eyebrow"><Leaf aria-hidden="true" /> Four corners to wander</p>
          <h2 id="world-title" className="sl-heading">Find your quiet place</h2>
          <p>Every trail has its own little mood. Choose a scene to take a closer look.</p>
        </header>

        <div className="environments__stage sl-leaf-border" aria-live="polite">
          <figure className="environments__image">
            <img key={activePlace.image} src={activePlace.image} alt={activePlace.alt} width="1344" height="756" />
            <figcaption><span>{activePlace.mood}</span><strong>{activePlace.name}</strong></figcaption>
          </figure>
          <div className="environments__details">
            <p className="environments__kicker">Explore the lands</p>
            <h3>{activePlace.name}</h3>
            <p>{activePlace.text}</p>
            <div className="environments__choices" role="group" aria-label="Choose an environment">
              {PLACES.map((place, index) => (
                <button
                  key={place.name}
                  type="button"
                  className={`environments__choice ${index === activeIndex ? 'is-selected' : ''}`}
                  aria-pressed={index === activeIndex}
                  aria-label={`Show ${place.name}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={place.image} alt="" loading="lazy" width="1344" height="756" />
                  <span>{place.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
