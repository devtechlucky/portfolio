type Project = {
  title: string;
  roleOrType: string;
  summary: string;
  stack: string[];
  highlight: string;
  liveUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    title: "PDF Citation Chat",
    roleOrType: "AI Web App · App Router",
    summary:
      "AI-powered PDF Q&A app that extracts document text in the browser, answers questions grounded in the uploaded file, and lets users click page citations to jump directly to highlighted quotes.",
    stack: ["Next.js", "TypeScript", "Gemini API", "pdfjs-dist"],
    highlight: "Client-side PDF parsing, structured JSON citations, and smooth scroll-to-highlight",
    liveUrl: "https://pdf-chat-citations.vercel.app/",
    githubUrl: "https://github.com/devtechlucky/pdf-chat-citations",
  },
  {
    title: "FlowPilot",
    roleOrType: "SaaS Landing Page · App Router",
    summary:
      "Warm editorial product landing page with a live client milestone preview card, monthly/annual pricing toggle, and interactive FAQ accordions.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlight: "Distinct visual identity, interactive pricing state, and accessible contrast",
    liveUrl: "https://flowpilot-landing-six.vercel.app/",
  },
  {
    title: "Next.js Dashboard",
    roleOrType: "Web Application · App Router",
    summary:
      "Multi-view dashboard built to practice structured layouts, data presentation, and responsive navigation.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    highlight: "Clean route organization and modular UI components",
  },
  {
    title: "Developer Portfolio",
    roleOrType: "Marketing & Showcase Site",
    summary:
      "Minimal, client-focused portfolio engineered for clear messaging, fast load times, and responsive viewing.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    highlight: "Focused layout hierarchy and reusable section components",
  },
  {
    title: "React Foundations Work",
    roleOrType: "UI & State Architecture",
    summary:
      "Hands-on builds reinforcing component composition, props, state flow, and predictable UI behavior.",
    stack: ["React", "JavaScript", "TypeScript"],
    highlight: "Strong grasp of core React patterns before scaling features",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl scroll-mt-20 border-t border-neutral-800/80 px-6 py-24"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase">
          Selected Work
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
          Projects built for practical execution.
        </h2>
        <p className="mt-4 leading-relaxed text-neutral-300">
          A look at the applications and exercises shaping my frontend workflow—focused
          on clean structure, responsiveness, and dependable interfaces.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-lg border border-neutral-800 bg-neutral-900/40 p-6 transition duration-200 hover:-translate-y-1 hover:border-neutral-600 hover:bg-neutral-900/70"
          >
            <div>
              <p className="text-xs font-medium text-neutral-400">
                {project.roleOrType}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                {project.summary}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs text-neutral-400">{project.highlight}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-xs text-neutral-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {(project.liveUrl || project.githubUrl) && (
                <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline underline-offset-4 transition hover:text-neutral-300"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-400 underline underline-offset-4 transition hover:text-white"
                    >
                      Source Code ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}