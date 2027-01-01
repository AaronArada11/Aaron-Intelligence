import { Cpu, Database, Layout, Wrench } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "AI / ML & RAG",
    icon: Cpu,
    items: [
      "Google Gemini API",
      "RAG Pipelines",
      "pgvector",
      "Langfuse Observability",
      "TensorFlow / LSTM",
      "MediaPipe",
      "OpenCV",
      "Prompt & Eval Engineering",
    ],
  },
  {
    title: "Backend & Cloud",
    icon: Database,
    items: [
      "Python",
      "FastAPI",
      "Supabase (Auth / RLS)",
      "PostgreSQL / SQL",
      "Redis Queues",
      "S3 Object Storage",
      "Docker",
      "Vercel / Railway",
    ],
  },
  {
    title: "Frontend",
    icon: Layout,
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "HTML / CSS",
      "Responsive UI",
    ],
  },
  {
    title: "Languages & Tooling",
    icon: Wrench,
    items: [
      "C++",
      "Java",
      "FFmpeg",
      "Git & GitHub",
      "REST APIs",
      "Automated Testing",
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="homepage-skills px-6 py-16"
      style={{ background: "var(--ctp-base)" }}
    >
      <div className="homepage-skills__inner mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2
            className="font-sans text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--ctp-text)" }}
          >
            Technical Skills
          </h2>
          <p className="font-mono text-xs" style={{ color: "var(--ctp-subtext0)" }}>
            Core stack across AI systems, backend APIs, and web interfaces
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map(({ title, icon: Icon, items }) => (
            <article
              key={title}
              className="flex flex-col gap-4 rounded-xl p-5"
              style={{
                background: "var(--ctp-mantle)",
                border: "1px solid var(--ctp-surface0)",
              }}
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={15}
                  aria-hidden="true"
                  style={{ color: "var(--ctp-accent)" }}
                />
                <h3
                  className="font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--ctp-text)" }}
                >
                  {title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label={title}>
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md px-2.5 py-1 font-sans text-xs font-medium"
                    style={{
                      background: "var(--ctp-surface0)",
                      color: "var(--ctp-text)",
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
