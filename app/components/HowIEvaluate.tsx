import { evaluationPrinciples } from "../data/evaluationPrinciples";

export default function HowIEvaluate() {
  return (
    <section id="evaluation" className="relative z-10 px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-500">
          How I Evaluate
        </p>

        <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          A result only counts if it holds up outside the data I tuned on.
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
          I treat evaluation as part of the system, not a final step. These are
          the rules I follow, and where they show up in my work.
        </p>

        <ol className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
          {evaluationPrinciples.map((principle, index) => (
            <li
              key={principle.title}
              className="grid gap-4 border-white/10 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 [&:not(:first-child)]:border-t"
            >
              <div className="flex gap-5 lg:col-span-5">
                <span className="pt-1 font-mono text-sm text-gray-600">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold leading-8">
                  {principle.title}
                </h3>
              </div>

              <div className="pl-10 lg:col-span-7 lg:pl-0">
                <p className="leading-7 text-gray-400">{principle.evidence}</p>

                <a
                  href={`/projects/${principle.project.slug}`}
                  className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 transition hover:text-blue-400"
                >
                  <span className="uppercase tracking-[0.2em]">Evidence</span>
                  <span className="text-gray-700">·</span>
                  <span className="whitespace-nowrap">
                    {principle.project.title} →
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
