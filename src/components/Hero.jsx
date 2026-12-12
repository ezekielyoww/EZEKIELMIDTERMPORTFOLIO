function Hero() {
  return (
    <section
      className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-5 md:grid-cols-2"
      id="home"
    >
      {/* Left Text Column */}
      <div className="py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Hello there! I'm
        </p>
        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[var(--heading)] sm:text-6xl md:text-7xl">
          Francisco Ezekiel Ello
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)]">
          Explore my work and my skills through this portfolio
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
      <div className="flex h-full items-end justify-center self-end md:justify-end">
        <img
          alt="Portrait of Francisco Ezekiel Ello"
          className="max-h-[calc(100vh-5rem)] w-full max-w-xl object-contain object-bottom md:translate-x-4"
          src="/myphoto.png"
        />
      </div>
    </section>
  )
}

export default Hero