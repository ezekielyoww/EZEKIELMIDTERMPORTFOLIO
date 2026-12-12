import { useState } from 'react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ theme, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]/10 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <a className="font-bold tracking-tight text-[var(--heading)]" href="#home">
          Francisco Ezekiel Ello</a>

        <button
          aria-expanded={isMenuOpen}
          className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm md:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>

        <div
          className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-4 border-b border-[var(--border)] bg-[var(--bg)] px-5 py-4 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ label, href }) => (
            <a
              className="text-sm hover:text-[var(--accent)]"
              href={href}
              key={href}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <button
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm hover:border-[var(--accent)]"
            onClick={onToggleTheme}
            type="button"
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
