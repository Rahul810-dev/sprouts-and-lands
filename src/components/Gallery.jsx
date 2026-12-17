import { useEffect, useRef, useState } from 'react'
import { Flower } from './Icons'
import './Gallery.css'

const SCREENS = [
  { title: 'A path to explore', note: 'Follow the trail and see who you meet along the way.', image: '/artwork/gameplay/gameplay-01.webp', alt: 'Mobile gameplay view of a companion exploring a winding path through a meadow' },
  { title: 'Plant something lovely', note: 'Choose a seed and make a little room for it to grow.', image: '/artwork/gameplay/gameplay-02.webp', alt: 'Mobile gameplay view of garden beds and a seed selection panel' },
  { title: 'Gather together', note: 'Find glowing surprises beneath the old forest trees.', image: '/artwork/gameplay/gameplay-03.webp', alt: 'Mobile gameplay view of a glowing gathering event in a moonlit forest' },
  { title: 'Make the land your own', note: 'Arrange garden plots, paths and cozy corners at your pace.', image: '/artwork/gameplay/gameplay-04.webp', alt: 'Mobile gameplay view of a valley with garden construction options' },
]

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const dialogRef = useRef(null)
  const activeScreen = activeIndex === null ? null : SCREENS[activeIndex]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeScreen && !dialog.open) dialog.showModal()
    if (!activeScreen && dialog.open) dialog.close()
  }, [activeScreen])

  const showPrevious = () => setActiveIndex((current) => (current + SCREENS.length - 1) % SCREENS.length)
  const showNext = () => setActiveIndex((current) => (current + 1) % SCREENS.length)

  return (
    <section id="gallery" className="gallery sl-section" aria-labelledby="gallery-title">
      <div className="sl-container">
        <header className="gallery__header">
          <p className="gallery__eyebrow"><Flower aria-hidden="true" /> A peek at the adventure</p>
          <h2 id="gallery-title" className="sl-title-panel">Little moments in the lands</h2>
          <p>Open a scene to take a closer look at the world and its gentle rhythms.</p>
        </header>

        <div className="gallery__grid">
          {SCREENS.map((screen, index) => (
            <button
              key={screen.image}
              className="gallery__tile sl-card"
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open gameplay screenshot ${index + 1}: ${screen.title}`}
            >
              <span className="gallery__image-wrap">
                <img src={screen.image} alt="" loading="lazy" width="756" height="1344" />
                <span className="gallery__open"><span aria-hidden="true">+</span> View scene</span>
              </span>
              <span className="gallery__caption">
                <span><strong>{screen.title}</strong><small>{screen.note}</small></span>
                <span className="gallery__number">0{index + 1}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="gallery__dialog"
        aria-labelledby="gallery-dialog-title"
        onCancel={() => setActiveIndex(null)}
        onClose={() => setActiveIndex(null)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') showPrevious()
          if (event.key === 'ArrowRight') showNext()
        }}
        onClick={(event) => { if (event.target === dialogRef.current) setActiveIndex(null) }}
      >
        {activeScreen && (
          <div className="gallery__lightbox">
            <button className="gallery__close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close image viewer">×</button>
            <button className="gallery__arrow gallery__arrow--previous" type="button" onClick={showPrevious} aria-label="Previous screenshot">‹</button>
            <figure>
              <img src={activeScreen.image} alt={activeScreen.alt} width="756" height="1344" />
              <figcaption>
                <span className="gallery__dialog-count">Scene {activeIndex + 1} of {SCREENS.length}</span>
                <h3 id="gallery-dialog-title">{activeScreen.title}</h3>
                <p>{activeScreen.note}</p>
              </figcaption>
            </figure>
            <button className="gallery__arrow gallery__arrow--next" type="button" onClick={showNext} aria-label="Next screenshot">›</button>
          </div>
        )}
      </dialog>
    </section>
  )
}
