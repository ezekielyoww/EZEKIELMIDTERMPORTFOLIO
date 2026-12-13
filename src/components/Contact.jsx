const contactLinks = [
  {
    label: 'Francisco Ezekiel C. Ello',
    detail: 'Facebook',
    href: 'https://www.facebook.com/ezekielyoww',
    icon: 'facebook',
    external: true,
  },
  {
    label: 'fcello@student.apc.edu.ph',
    detail: 'Email',
    href: 'https://outlook.office.com/mail/deeplink/compose?to=fcello%40student.apc.edu.ph',
    icon: 'microsoft',
    external: true,
  },
  {
    label: '+63 925 387 7122',
    detail: 'Phone',
    href: 'tel:+639253877122',
    icon: 'phone',
    iconStyle: 'solid',
  },
  {
    label: 'Francisco Ezekiel Ello',
    detail: 'LinkedIn',
    href: 'https://www.linkedin.com/in/francisco-ezekiel-ello-b2174737a/',
    icon: 'linkedin',
    external: true,
  },
  {
    label: '@ezekielyoww',
    detail: 'GitHub',
    href: 'https://github.com/ezekielyoww',
    icon: 'github',
    external: true,
  },
  {
    label: '@ezekielyoww',
    detail: 'TikTok',
    href: 'https://www.tiktok.com/@ezekielyoww',
    icon: 'tiktok',
    external: true,
  },
]

function Contact() {
  return (
    <section
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:py-28"
      id="contact"
    >
      <div className="grid items-center gap-10 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/80 p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-16 lg:p-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Get in touch
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--heading)] sm:text-4xl">
            Contact me here
          </h2>
          <p className="mt-3 text-lg text-[var(--muted)]">BSIT Student</p>

          <ul
            aria-label="Contact links"
            className="mt-5 grid gap-3 sm:grid-cols-2"
          >
            {contactLinks.map(
              ({ label, detail, href, icon, external, iconStyle }) => (
                <li key={detail}>
                  <a
                    className="group flex min-w-0 items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/55 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg)]"
                    href={href}
                    rel={external ? 'noopener noreferrer' : undefined}
                    target={external ? '_blank' : undefined}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)]/25">
                      <i
                        aria-hidden="true"
                        className={`fa-${iconStyle ?? 'brands'} fa-${icon} text-xl`}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                        {detail}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-[var(--heading)]">
                        {label}
                      </span>
                    </span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-xs lg:w-64 lg:translate-y-8">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-2">
            <img
              alt="Photo of Ezekiel"
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              loading="lazy"
              src="/myphoto.png"
            />
            <div className="pointer-events-none absolute inset-x-2 bottom-2 h-1/3 rounded-b-2xl bg-gradient-to-t from-slate-950/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
