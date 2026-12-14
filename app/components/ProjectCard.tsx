import Image from "next/image";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

// Full class names are spelled out so Tailwind can detect them.
const cardStyles = {
  blue: {
    card: "border-white/10 bg-white/[0.03] hover:border-blue-500/40 hover:bg-white/[0.05] hover:shadow-[0_0_50px_rgba(59,130,246,0.08)]",
    visual: "border-white/10",
    pipeline: "from-blue-500/15 via-black to-purple-600/10",
    label: "text-blue-400",
    link: "text-blue-400 hover:text-blue-300",
  },
  amber: {
    card: "border-amber-400/30 bg-amber-400/[0.05] hover:border-amber-300/60 hover:bg-amber-400/[0.08] hover:shadow-[0_0_60px_rgba(251,191,36,0.12)]",
    visual: "border-amber-400/20",
    pipeline: "from-amber-400/15 via-black to-yellow-600/10",
    label: "text-amber-400",
    link: "text-amber-400 hover:text-amber-300",
  },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const style = cardStyles[project.accent ?? "blue"];

  return (
    <div className={`flex h-full flex-col rounded-3xl border p-8 transition duration-300 hover:-translate-y-1 ${style.card}`}>
      <div className={`mb-8 overflow-hidden rounded-2xl border ${style.visual}`}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            width={1672}
            height={941}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            className="aspect-video w-full object-cover"
          />
        ) : project.pipeline ? (
          <div className={`flex aspect-video items-center justify-center bg-gradient-to-br ${style.pipeline}`}>
            <div className="text-center">
              <p className={`text-sm uppercase tracking-[0.3em] ${style.label}`}>
                {project.pipeline.label}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 px-6 text-xs text-gray-400">
                {project.pipeline.steps.map((step, i) => (
                  <span key={step} className="flex items-center gap-2">
                    {i > 0 && <span className="text-gray-700">→</span>}
                    <span className="rounded-full border border-white/10 px-3 py-2">
                      {step}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <p className="text-sm text-gray-500">{number}</p>

      <h3 className="mt-5 text-3xl font-semibold">{project.title}</h3>

      <p className="mt-4 max-w-2xl leading-7 text-gray-400">
        {project.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.metrics && project.metrics.length > 0 ? (
        <div className="mt-10 flex gap-10">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-3xl font-semibold">{metric.value}</p>
              <p className="mt-1 text-sm text-gray-500">{metric.label}</p>
            </div>
          ))}
        </div>
      ) : project.highlight ? (
        <div className="mt-10">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
            {project.highlight}
          </p>
        </div>
      ) : null}

      <a
        href={`/projects/${project.slug}`}
        className={`mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium transition ${style.link}`}
      >
        View Case Study
        <span>→</span>
      </a>
    </div>
  );
}
