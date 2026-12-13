import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div
      className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            `linear-gradient(var(--image-overlay), var(--image-overlay)), url("${import.meta.env.BASE_URL}bgimage.png")`,
        }}
      />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
