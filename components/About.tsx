export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl border-t border-neutral-800/80 px-6 py-24"
    >
      <div className="grid gap-12 md:grid-cols-12 md:items-start">
        <div className="md:col-span-7">
          <p className="text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
            About
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Thoughtful interfaces built for clarity and speed.
          </h2>
          <p className="mt-5 leading-relaxed text-neutral-300">
            I focus on building modern web applications with React and Next.js
            that feel intuitive from the first click. My approach centers on
            clean component structure, responsive layouts across screen sizes, and
            steady, reliable execution from initial layout to live deployment.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-400">
            Whether refining a landing page or structuring an interactive
            dashboard, I aim to keep code maintainable and user experiences
            uncluttered.
          </p>
        </div>

        <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-6 md:col-span-5">
          <h3 className="text-sm font-medium text-white">Core Focus</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
            <li>Next.js (App Router) &amp; React</li>
            <li>TypeScript &amp; Tailwind CSS</li>
            <li>Responsive UI &amp; Component Architecture</li>
            <li>Clean Git Workflows &amp; Iterative Delivery</li>
          </ul>
        </div>
      </div>
    </section>
  );
}