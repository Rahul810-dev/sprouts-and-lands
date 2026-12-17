// Single place to wire official artwork. Set a path (string) once the real
// files exist, e.g. import logo from './assets/<actual-file>.png'
// Every component falls back to built-in CSS/SVG art while a value is null.
export const ASSETS = {
  logo: null,        // official game logo
  heroArt: null,     // wide promotional landscape for the Hero
  aboutCards: [null, null, null, null], // one illustration per About card
}