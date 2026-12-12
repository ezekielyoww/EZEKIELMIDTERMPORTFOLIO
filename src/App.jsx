import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') ?? 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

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
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
    </div>
  )
}

export default App
