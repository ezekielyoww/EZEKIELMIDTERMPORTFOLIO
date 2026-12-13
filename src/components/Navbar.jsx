import { useEffect, useState } from 'react'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

const byPrefixAndName = {
  fas: {
    bars: faBars,
    xmark: faXmark,
  },
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    localStorage.setItem('theme', theme)

    const themeColor = document.querySelector('meta[name="theme-color"]')
    themeColor?.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0f172a')
  }, [theme])

  return (
    <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]/5 shadow-sm backdrop-blur-xl">
      <nav
        className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <a
          className="flex items-center gap-3 font-semibold text-[var(--heading)]"
          href="#home"
        >
          <img
            alt="John Fortnite"
            className="size-9 shrink-0 rounded-full border border-[var(--border)] object-cover"
            src={`${import.meta.env.BASE_URL}johnfortnite.jpg`}
          />
          <span>Ezekiel</span>
        </a>
        <div className="flex items-center gap-3 md:gap-8">
          <div
            className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-4 border-b border-[var(--border)] bg-[var(--bg)] px-5 py-4 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
            id="primary-navigation"
          >
            {links.map(({ label, href }) => (
              <a
                className="text-sm font-medium text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                href={href}
                key={href}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            className="flex size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--heading)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            onClick={() => setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            type="button"
          >
            <i
              aria-hidden="true"
              className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'} text-sm`}
            />
            <span className="sr-only">
              Switch to {theme === 'light' ? 'dark' : 'light'} mode
            </span>
          </button>
          <button
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            className="flex size-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--heading)] md:hidden"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <FontAwesomeIcon
              aria-hidden="true"
              icon={
                isMenuOpen
                  ? byPrefixAndName.fas['xmark']
                  : byPrefixAndName.fas['bars']
              }
            />
            <span className="sr-only">
              {isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            </span>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
