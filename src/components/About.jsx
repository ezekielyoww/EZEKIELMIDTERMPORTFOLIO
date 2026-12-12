const skillGroups = [
  {
    category: 'Frontend & UI Development',
    skills: ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'JSX (React)'],
  },
  {
    category: 'UI/UX & Prototyping',
    skills: ['Figma', 'Wireframing', 'UI design', 'Interactive prototypes'],
  },
  {
    category: 'Low-Code & Mobile Development',
    skills: ['OutSystems', 'Flutter', 'Dart'],
  },
  {
    category: 'Programming',
    skills: ['Python', 'Java'],
  },
  {
    category: 'Database Management',
    skills: ['MySQL queries', 'ER Diagrams', 'Normalization'],
  },
  {
    category: 'Cloud & Networking',
    skills: ['AWS', 'Microsoft Azure', 'Basic networking concepts'],
  },
  {
    category: 'Systems & Version Control',
    skills: ['Basic Linux commands', 'Git', 'GitHub'],
  },
  {
    category: 'Embedded Systems & IoT',
    skills: [
      'Arduino / microcontroller programming',
      'Basic circuit prototyping',
      'Sensors',
      'Displays',
      'Breadboards',
    ],
  },
  {
    category: 'Creative & Media Editing',
    skills: ['Canva', 'Photoshop', 'CapCut', 'Adobe Studio'],
  },
]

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
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-[var(--heading)]">
            Skills
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map(({ category, skills }) => (
              <article
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 p-5"
                key={category}
              >
                <h4 className="font-semibold text-[var(--heading)]">
                  {category}
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-sm text-[var(--text)]"
                      key={skill}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
