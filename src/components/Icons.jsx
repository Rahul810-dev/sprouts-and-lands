export function Leaf({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20 3C9 3 4 9 4 16c0 1.6.4 3 1 4 1-5 4-9 9-11-4 3-6 7-6.6 12.4C16.2 21 20 15 20 3z" fill="currentColor" />
    </svg>
  )
}

export function Flower({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <circle cx="12" cy="5" r="3.5" /><circle cx="19" cy="12" r="3.5" />
        <circle cx="12" cy="19" r="3.5" /><circle cx="5" cy="12" r="3.5" />
      </g>
      <circle cx="12" cy="12" r="3" fill="#f7d774" />
    </svg>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  )
}
export function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </svg>
  )
}
export function GamepadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M7 7h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15.5 13h-7l-1.1 1.8A3 3 0 0 1 2 13v-1a5 5 0 0 1 5-5z" />
      <path d="M8 9.5v2M7 10.5h2M16 10.5h.01M18 11.5h.01" />
    </svg>
  )
}
export function TagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" /><circle cx="8" cy="8" r="1.5" />
    </svg>
  )
}