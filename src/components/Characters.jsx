import { useState } from 'react'
import { Flower, Leaf } from './Icons'
import './Characters.css'

const CHARACTERS = [
  {
    id: 'pink',
    name: 'Pink',
    source: 'pink',
    accent: 'pink',
    description: 'A bright-hearted friend who spots little wonders along the path.',
  },
  {
    id: 'light-blue',
    name: 'Light Blue',
    source: 'light-blue',
    accent: 'blue',
    description: 'A gentle explorer who brings a calm spirit to every outing.',
  },
  {
    id: 'black',
    name: 'Black',
    source: 'black',
    accent: 'dark',
    description: 'A curious trailblazer who loves discovering glowing seedlings.',
  },
  {
    id: 'yellow',
    name: 'Yellow',
    source: 'yellow',
    accent: 'yellow',
    description: 'A sunny companion who brings warmth to the group’s adventures.',
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    source: 'rainbow',
    accent: 'rainbow',
    description: 'A colorful dreamer who makes every new place feel magical.',
  },
]

const POSES = [
  { id: 'front', label: 'Front', accessibleLabel: 'front-facing' },
  { id: 'side', label: 'Side', accessibleLabel: 'side view' },
  { id: 'walking', label: 'Walking', accessibleLabel: 'walking' },
]

function poseImage(character, pose) {
  return `/characters/${character.source}-${pose}.png`
}

export default function Characters() {
  const [selectedId, setSelectedId] = useState('black')
  const [selectedPose, setSelectedPose] = useState('front')
  const selectedCharacter = CHARACTERS.find(({ id }) => id === selectedId) ?? CHARACTERS[0]

  function selectCharacter(id) {
    setSelectedId(id)
    setSelectedPose('front')
  }

  return (
    <section id="companions" className="characters sl-section" aria-labelledby="characters-title">
      <Leaf className="characters__deco characters__deco--left sl-float" aria-hidden="true" />
      <Flower className="characters__deco characters__deco--right sl-float" aria-hidden="true" />

      <div className="sl-container">
        <header className="characters__header">
          <span className="characters__eyebrow">A little crew, a lot of heart</span>
          <h2 id="characters-title" className="sl-title-panel">Meet Your Companions</h2>
          <p className="characters__intro">
            Pick a friend, explore their poses, and get ready to wander through the world together.
          </p>
        </header>

        <div className="characters__stage sl-leaf-border" data-accent={selectedCharacter.accent}>
          <div className="characters__visual" aria-live="polite" aria-atomic="true">
            <span className="characters__visual-label">Your companion</span>
            <div className={`characters__figure characters__figure--${selectedPose}`}>
              <img
                key={`${selectedCharacter.id}-${selectedPose}`}
                className="characters__portrait"
                src={poseImage(selectedCharacter, selectedPose)}
                alt={`${selectedCharacter.name} companion, ${POSES.find(({ id }) => id === selectedPose)?.accessibleLabel} pose`}
                draggable="false"
              />
            </div>
            <span className="characters__ground" aria-hidden="true" />
            <p className="characters__pose-status">
              {selectedCharacter.name} · {POSES.find(({ id }) => id === selectedPose)?.label} pose
            </p>
          </div>

          <div className="characters__details">
            <p className="characters__kicker"><Leaf aria-hidden="true" /> Choose your companion</p>
            <h3 className="characters__name">{selectedCharacter.name}</h3>
            <p className="characters__description">{selectedCharacter.description}</p>

            <div className="characters__control-block">
              <h4 className="characters__control-title" id="character-select-label">Meet the crew</h4>
              <div className="characters__crew" role="group" aria-labelledby="character-select-label">
                {CHARACTERS.map((character) => {
                  const isSelected = character.id === selectedId
                  return (
                    <button
                      key={character.id}
                      type="button"
                      className={`characters__crew-button${isSelected ? ' is-selected' : ''}`}
                      aria-label={`Select ${character.name} companion`}
                      aria-pressed={isSelected}
                      onClick={() => selectCharacter(character.id)}
                    >
                      <span className="characters__crew-art">
                        <img src={poseImage(character, 'front')} alt="" loading="lazy" />
                      </span>
                      <span>{character.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="characters__control-block">
              <h4 className="characters__control-title" id="pose-select-label">Switch their pose</h4>
              <div className="characters__poses" role="group" aria-labelledby="pose-select-label">
                {POSES.map((pose) => {
                  const isSelected = pose.id === selectedPose
                  return (
                    <button
                      key={pose.id}
                      type="button"
                      className={`characters__pose-button${isSelected ? ' is-selected' : ''}`}
                      aria-label={`Show ${pose.accessibleLabel} pose for ${selectedCharacter.name}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedPose(pose.id)}
                    >
                      <span className={`characters__pose-art characters__pose-art--${pose.id}`}>
                        <img src={poseImage(selectedCharacter, pose.id)} alt="" loading="lazy" />
                      </span>
                      <span>{pose.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="characters__hint">
              Choose a pose to see {selectedCharacter.name} ready to explore.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
