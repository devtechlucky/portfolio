export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
          Frontend Engineer · React &amp; Next.js
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Lucky Okeh
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-neutral-300">
          I build fast, responsive web applications with clean interfaces and
          thoughtful architecture. Focused on turning product ideas into reliable,
          client-ready software with [Next.js](https://nextjs.org/) and
          [React](https://react.dev/).
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-md border border-neutral-800 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-600 hover:text-white"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}