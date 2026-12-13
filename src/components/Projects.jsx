import { useState } from 'react'

const projects = [
  {
    id: 'bmo-management-system',
    category: 'RPA Systems · BSIT-251',
    title: 'BMO Management System',
    description:
      'An application made in OutSystems that digitizes equipment borrowing and returns at the Asia Pacific College Building Management Office. Students can browse available equipment and track their requests, while administrators manage the process.',
    image: `${import.meta.env.BASE_URL}bmo-management-system.png`,
    imageAlt:
      'BMO student dashboard showing available equipment and borrow requests',
    technologies: ['OutSystems'],
    link: 'https://edulab05.outsystemsenterprise.com/BMO_Balik_Mo_Okay/',
    membersLabel: 'Group members',
    members: [
      'Francisco Ezekiel C. Ello',
      'Jenelle Rose P. Ganalon',
      'Chylle Nakeisha C. Iligan',
      'Aldrich Jarl P. Ocier',
      'Alliana Grace S. Perono',
    ],
  },
  {
    id: 'bmo-system-v1',
    category: 'DATASTRUC · BSIT-251',
    title: 'BMO System v1',
    description:
      'An earlier version of our equipment-borrowing app, built for DATASTRUC to implement first-in, first-out (FIFO) queue behavior. This project became the foundation for our later BMO Management System in OutSystems. Built with HTML, CSS, JavaScript, and Python.',
    image: `${import.meta.env.BASE_URL}bmo-fifo-borrowing-queue.png`,
    imageAlt: 'Student dashboard for the BMO equipment borrowing queue',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python'],
    link: 'https://bmo.aldocr.space/student',
    membersLabel: 'Group members',
    members: [
      'Francisco Ezekiel C. Ello',
      'Chylle Nakeisha C. Iligan',
      'Aldrich Jarl P. Ocier',
      'Alliana Grace S. Perono',
    ],
  },
  {
    id: 'ramline-v1',
    category: 'USERDES · BSIT-251',
    title: 'RAMLine v1',
    description:
      'A cafeteria preorder web app and UI/UX concept built with HTML, CSS, and JavaScript. It organizes food vendors on the Ground Floor and 7th Floor into browsable stall cards, with interactive menu modals and preorder tracking so students can order ahead and pick up meals between classes.',
    image: `${import.meta.env.BASE_URL}ramline.png`,
    imageAlt: 'RAMLine cafeteria preorder interface showing campus food stalls',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://elloramlineapp.unaux.com/?i=1',
    membersLabel: 'Built by',
    members: ['Francisco Ezekiel C. Ello'],
  },
  {
    id: 'ramline-v2',
    category: 'WEBPROG · BSIT-251',
    title: 'RAMLine v2',
    description:
      'A WEBPROG version of the RAMLine cafeteria preorder app, featuring stall browsing, a shopping cart, and payment options. Built with Bootstrap, HTML, CSS, and JavaScript.',
    image: `${import.meta.env.BASE_URL}ramline-v2.png`,
    imageAlt:
      'RAMLine V2 cafeteria ordering page with food stalls and a shopping cart',
    technologies: ['Bootstrap', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://ezekielyoww.github.io/RAMLINEWEBPROG/',
    membersLabel: 'Built by',
    members: ['Francisco Ezekiel C. Ello'],
  },
  {
    id: 'ramline-v3',
    category: 'WEBPROG · BSIT-251',
    title: 'RAMLine v3',
    description:
      'A React-based cafeteria stall directory built with Vite. Students can browse Ground Floor and 7th Floor stalls, search and filter by food category, and check stall hours and availability.',
    image: `${import.meta.env.BASE_URL}ramline-v3.png`,
    imageAlt:
      'RAMLine v3 stall directory showing Ground Floor vendors and their availability',
    technologies: ['React', 'Vite', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/ezekielyoww/ramlinebyezekiel',
    membersLabel: 'Built by',
    members: ['Francisco Ezekiel C. Ello'],
  },
  {
    id: 'valotips',
    category: 'WEBPROG · BSIT-251',
    title: 'VALOTIPS',
    description:
      'A VALORANT news and tips platform created for a WEBPROG assignment using HTML, CSS, and JavaScript. It covers the competitive scene, game updates, and gameplay tips to help players stay informed and improve their skills.',
    image: `${import.meta.env.BASE_URL}valotips.png`,
    imageAlt: 'VALOTIPS homepage with navigation for news, blogs, and about',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://ezekielyoww.github.io/valotipsbyezekiel/',
    membersLabel: 'Built by',
    members: ['Francisco Ezekiel C. Ello'],
  },
]

function Projects() {
  const [searchQuery, setSearchQuery] = useState('')
  const searchTerms = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const filteredProjects = projects.filter((project) => {
    const searchableText = [
      project.title,
      project.category,
      project.description,
      ...project.technologies,
      ...project.members,
    ]
      .join(' ')
      .toLowerCase()

    return searchTerms.every((term) => searchableText.includes(term))
  })

  return (
    <section
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20"
      id="projects"
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
        Selected work
      </p>
      <h2
        className="text-4xl font-bold tracking-tight text-[var(--heading)] sm:text-5xl"
        id="projects-title"
      >
        Projects
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--text)]">
        All projects I worked on, whether groupwork or individual projects.
      </p>
      <label className="sr-only" htmlFor="project-search">
        Search projects by name, description, or technology
      </label>
      <input
        className="mt-8 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--heading)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/30"
        id="project-search"
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search projects, technologies, tags..."
        type="search"
        value={searchQuery}
      />
      <div className="mt-10 flex flex-col gap-6">
        {filteredProjects.length === 0 ? (
          <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-6 text-[var(--muted)]">
            No projects found. Try a different search.
          </p>
        ) : filteredProjects.map(
          ({
            id,
            category,
            title,
            description,
            image,
            imageAlt,
            technologies,
            link,
            membersLabel,
            members,
          }) => (
            <article
              className="grid gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-8 sm:p-8"
              key={id}
            >
              <img
                alt={imageAlt}
                className="aspect-video w-full rounded-xl bg-[var(--bg)] object-contain sm:aspect-auto sm:h-full sm:object-cover sm:object-center"
                loading="lazy"
                src={image}
              />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {category}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--heading)]">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--text)]">
                  {description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-4">
                  {technologies.map((technology) => (
                    <li
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-1.5 text-xs font-medium text-[var(--muted)]"
                      key={technology}
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
                {link && (
                  <a
                    className="mt-5 inline-flex rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85"
                    href={link}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Visit the project
                  </a>
                )}
                <p className="mt-5 text-sm font-medium text-[var(--muted)]">
                  {membersLabel}
                </p>
                <ul className="mt-2 space-y-1 text-sm leading-relaxed text-[var(--text)]">
                  {members.map((member) => (
                    <li key={member}>{member}</li>
                  ))}
                </ul>
              </div>
            </article>
          ),
        )}
      </div>
    </section>
  )
}

export default Projects
