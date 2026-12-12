import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

function App() {
  return (
    <div
      className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors"
      style={{
        backgroundImage:
          'linear-gradient(var(--image-overlay), var(--image-overlay)), url("/bgimage.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
