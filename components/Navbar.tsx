export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="text-base font-semibold tracking-tight text-white sm:text-lg"
        >
          Lucky Okeh
        </a>

        <div className="flex items-center gap-3 text-xs text-neutral-300 sm:gap-6 sm:text-sm">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a
            href="#contact"
            className="rounded-md bg-white px-3 py-1.5 font-medium text-neutral-950 transition hover:bg-neutral-200 sm:px-3.5"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}