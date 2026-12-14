import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.05] hover:shadow-[0_0_50px_rgba(59,130,246,0.08)]">
      <div className="mb-8 overflow-hidden rounded-2xl border border-white/10">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            className="aspect-video w-full object-cover"
          />
        ) : project.pipeline ? (
          <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-blue-500/15 via-black to-purple-600/10">
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-blue-400">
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
        className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium text-blue-400 transition hover:text-blue-300"
      >
        View Case Study
        <span>→</span>
      </a>
    </div>
  );
}
