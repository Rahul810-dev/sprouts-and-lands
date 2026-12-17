
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Characters from './components/Characters'
import Features from './components/Features'
import Environments from './components/Environments'
import Gallery from './components/Gallery'
import Booking from './components/Booking'
import Release from './components/Release'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Characters />
        <Features />
        <Environments />
        <Gallery />
        <Booking />
        <Release />
      </main>

      <Footer />
    </>
  )
}

export default App
