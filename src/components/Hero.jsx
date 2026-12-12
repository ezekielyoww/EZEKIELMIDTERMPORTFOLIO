function Hero() {
  return (
    <section
      className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center px-5 py-20"
      id="home"
    >
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Welcome to my portfolio
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[var(--heading)] sm:text-6xl md:text-7xl">
        Francisco Ezekiel Ello.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)]">
          Explore my work, learn a little about me, and get in touch.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            className="rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            href="#projects"
          >
            View my projects
          </a>
          <a
            className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--heading)] transition-colors hover:border-[var(--accent)]"
            href="#contact"
          >
            Contact me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
