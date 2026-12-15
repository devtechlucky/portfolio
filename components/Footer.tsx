export default function Footer() {
  return (
    <footer className="border-t border-neutral-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-neutral-400 sm:flex-row">
        <p>© 2026 Lucky Okeh. Built with Next.js.</p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/devtechlucky"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/lucky-okeh-84334488/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="mailto:devtechlucky@gmail.com"
            className="transition hover:text-white"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}