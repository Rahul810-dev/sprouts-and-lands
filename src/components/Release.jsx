import { CalendarIcon, ClockIcon, GamepadIcon, TagIcon, Leaf, Flower } from './Icons'
import './Release.css'

const INFO = [
  { Icon: CalendarIcon, label: 'Release Date', value: '24 February 2027' },
  { Icon: ClockIcon, label: 'Release Time', value: '3:30 PM IST' },
  { Icon: GamepadIcon, label: 'Platforms', value: 'Steam and Epic Games Store' },
  { Icon: TagIcon, label: 'Price', value: 'FREE', highlight: true },
]

export default function Release() {
  return (
    <section id="release" className="release sl-section" aria-labelledby="release-title">
      <div className="sl-container">
        <div className="release__panel sl-leaf-border">
          <Leaf className="release__deco release__deco--1 sl-float" />
          <Flower className="release__deco release__deco--2 sl-float" />
          <Leaf className="release__deco release__deco--3 sl-float" />

          <h2 id="release-title" className="release__title">Your Adventure Begins Soon!</h2>

          <ul className="release__list">
            {INFO.map(({ Icon, label, value, highlight }) => (
              <li key={label} className="release__item">
                <span className="release__icon"><Icon /></span>
                <span className="release__label">{label}</span>
                <span className={`release__value ${highlight ? 'release__value--free' : ''}`}>{value}</span>
              </li>
            ))}
          </ul>

          <a href="#booking" className="sl-btn sl-btn--secondary release__cta">Pre-book Your Free Copy</a>
        </div>
      </div>
    </section>
  )
}