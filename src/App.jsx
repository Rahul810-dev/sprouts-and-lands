
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Release from './components/Release'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />

        {/* Teammate sections will be added here later:
            Characters, Features, Environments, Gallery and Booking.
        */}

        <Release />
      </main>

      <Footer />
    </>
  )
}

export default App
