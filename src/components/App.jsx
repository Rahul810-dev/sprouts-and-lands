import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Release from './components/Release'
import Footer from './components/Footer'

/* ------------------------------------------------------------------
   TEAMMATE INTEGRATION
   Drop each teammate's file at the path below and it is picked up
   automatically (default export). Until then an empty anchor keeps the
   navbar links working. Nothing is duplicated or reimplemented here.
------------------------------------------------------------------- */
const found = import.meta.glob(
  [
    './components/Characters.jsx',
    './components/Features.jsx',
    './components/Environments.jsx',
    './components/Gallery.jsx',
    './components/Booking.jsx',
  ],
  { eager: true },
)

// anchorId is only used for the placeholder; real components keep their own ids.
function Slot({ file, anchorId }) {
  const Comp = found[`./components/${file}.jsx`]?.default
  return Comp ? <Comp /> : <div id={anchorId} className="app-slot" data-slot={file} />
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Slot file="Characters" anchorId="companions" />
        <Slot file="Features" />
        <Slot file="Environments" anchorId="world" />
        <Slot file="Gallery" anchorId="gallery" />
        <Slot file="Booking" anchorId="booking" />
        <Release />
      </main>
      <Footer />
    </div>
  )
}