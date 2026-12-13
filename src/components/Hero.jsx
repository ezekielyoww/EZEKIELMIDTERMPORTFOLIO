import { useEffect, useState } from 'react'

const roles = [
  'Francisco Ezekiel Ello',
  'BSIT Student',
  'Aspiring Cloud Engineer',
  'Aspiring UI/UX Designer',
  'Aspiring Mobile Developer',
  'Aspiring Front-End Developer',
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [isChanging, setIsChanging] = useState(false)

  useEffect(() => {
    let transitionTimeout

    const interval = setInterval(() => {
      setIsChanging(true)
      transitionTimeout = setTimeout(() => {
        setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length)
        setIsChanging(false)
      }, 350)
    }, 2500)

    return () => {
      clearInterval(interval)
      clearTimeout(transitionTimeout)
    }
  }, [])

  return (
    <section
      className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-5 md:grid-cols-2"
      id="home"
    >
      <div className="py-12 md:py-20">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Hello there! I'm Ezekiel
        </p>
        <h1
          aria-live="polite"
          className={`max-w-3xl text-5xl font-bold leading-tight tracking-tight text-[var(--heading)] transition-all duration-300 sm:text-6xl md:text-7xl ${
            isChanging ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {roles[roleIndex]}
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
            className="rounded-full border-2 border-[var(--accent)] bg-[var(--accent)]/15 px-6 py-3 text-sm font-semibold text-[var(--heading)] shadow-[0_0_20px_rgb(109_40_217/25%)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white hover:shadow-[0_8px_24px_rgb(109_40_217/35%)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            href="#contact"
          >
            Contact me
          </a>
        </div>
      </div>
      <div className="flex h-full items-end justify-center self-end md:justify-end">
        <img
          alt="Francisco Ezekiel Ello"
          className="hero-photo max-h-[50vh] w-auto max-w-full object-contain object-bottom md:max-h-[calc(100vh-5rem)] md:w-full md:max-w-xl"
          src={`${import.meta.env.BASE_URL}myphoto.png`}
        />
      </div>
    </section>
  )
}

export default Hero