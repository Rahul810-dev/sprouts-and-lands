import { ASSETS } from '../assets'
import { Leaf } from './Icons'

/* Official logo if wired in assets.js, otherwise a pixel wordmark fallback. */
export default function Logo({ compact = false, className = '' }) {
  if (ASSETS.logo) {
    return <img className={className} src={ASSETS.logo} alt="Sprouts and Lands" />
  }
  return (
    <span className={`logo-fallback ${compact ? 'logo-fallback--compact' : ''} ${className}`} aria-label="Sprouts and Lands">
      <Leaf className="logo-fallback__leaf" />
      <span className="logo-fallback__text">
        <span>SPROUTS</span>
        <small>and Lands</small>
      </span>
    </span>
  )
}