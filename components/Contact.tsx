export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl border-t border-neutral-800/80 px-6 py-24"
    >
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-8 sm:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Have a project or role in mind? Let&apos;s talk.
          </h2>
          <p className="mt-4 leading-relaxed text-neutral-300">
            I&apos;m open to freelance frontend work, collaborative builds, and
            opportunities where I can help ship fast, clean interfaces with{" "}
            <a
              href="https://nextjs.org/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-neutral-600 underline-offset-4 transition hover:text-white"
            >
              Next.js
            </a>{" "}
            and{" "}
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-neutral-600 underline-offset-4 transition hover:text-white"
            >
              React
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="mailto:devtechlucky@gmail.com"
              className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
            >
              Send an Email
            </a>
            <a
              href="https://github.com/devtechlucky"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-neutral-800 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-600 hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/lucky-okeh-84334488/"
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-neutral-800 px-5 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-600 hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}