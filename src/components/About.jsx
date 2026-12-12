function About() {
  return (
    <section
      aria-labelledby="about-title"
      className="scroll-mt-24 bg-[var(--surface)] py-20"
      id="about"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Get to know me
          </p>
          <h2
            className="text-4xl font-bold tracking-tight text-[var(--heading)] sm:text-5xl"
            id="about-title"
          >
            About Me
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--text)]">
            I am a BSIT student at Asia Pacific College who enjoys blending
            technology with creative design whenever possible.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-[var(--text)]">
            I have prior experience building web apps with low-code platforms
            like OutSystems. I am refreshing my HTML and CSS fundamentals for
            frontend layouts while expanding my skills in Tailwind CSS,
            Bootstrap, and JSX for building component-driven UIs with React.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
