function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-[var(--muted)]">
          &copy; 2026 Francisco Ezekiel Ello
        </p>
        <a
          className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          href="#home"
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}

export default Footer
