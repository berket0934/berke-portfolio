import Image from "next/image";
import Link from "next/link";
import type {
  Accent,
  CalloutSection,
  CaseStudy as CaseStudyData,
  CaseStudySection,
  PanelSection,
  ReflectionSection,
  SplitSection,
  StatsSection,
  StepsSection,
  VersionsSection,
} from "../data/caseStudies";

// Full class names are spelled out so Tailwind can detect them.
const accents: Record<
  Accent,
  {
    glow: string;
    text: string;
    title: string;
    tint: string;
    hoverBorder: string;
    secondaryHover: string;
    callout: string;
  }
> = {
  blue: {
    glow: "bg-blue-600/15",
    text: "text-blue-500",
    title: "",
    tint: "",
    hoverBorder: "hover:border-blue-500/40",
    secondaryHover: "hover:border-blue-500/50",
    callout: "border-blue-500/20 bg-blue-500/[0.05]",
  },
  amber: {
    glow: "bg-amber-500/10",
    text: "text-amber-400",
    title: "text-amber-300",
    tint: "text-amber-100",
    hoverBorder: "hover:border-amber-400/40",
    secondaryHover: "hover:border-amber-400/50",
    callout: "border-amber-400/20 bg-amber-400/[0.05]",
  },
};

type AccentClasses = (typeof accents)[Accent];

const headingWidths = {
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
} as const;

const statColumns = {
  "2": "sm:grid-cols-2",
  "2-4": "sm:grid-cols-2 lg:grid-cols-4",
  "2-5": "sm:grid-cols-2 lg:grid-cols-5",
} as const;

function cx(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function Eyebrow({ children, a }: { children: string; a: AccentClasses }) {
  return (
    <p className={`text-sm uppercase tracking-[0.25em] ${a.text}`}>
      {children}
    </p>
  );
}

function Heading({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return <h2 className={cx("mt-5 text-4xl font-bold", className)}>{children}</h2>;
}

function Split({ s, a }: { s: SplitSection; a: AccentClasses }) {
  return (
    <section className="relative z-10 px-6 py-24">
      <div
        className={cx(
          "mx-auto grid max-w-6xl lg:grid-cols-2",
          s.compact ? "gap-10" : "gap-16"
        )}
      >
        <div>
          <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
          <Heading className={s.tintHeading ? a.tint : undefined}>
            {s.heading}
          </Heading>
        </div>

        <div className="space-y-6 text-lg leading-8 text-gray-400">
          {s.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps({ s, a }: { s: StepsSection; a: AccentClasses }) {
  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading>{s.heading}</Heading>

        <div
          className={cx(
            "mt-12 grid gap-4",
            s.columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {s.steps.map((step) => (
            <div
              key={step.number}
              className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 ${a.hoverBorder}`}
            >
              <p className="text-sm text-gray-600">{step.number}</p>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-7 text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const statTiles = {
  compact: {
    box: "p-6",
    value: "text-2xl font-semibold",
    label: "mt-2 text-sm text-gray-500",
  },
  name: {
    box: "p-6",
    value: "font-medium",
    label: "mt-2 text-sm text-gray-500",
  },
  large: {
    box: "p-8",
    value: "text-4xl font-semibold",
    label: "mt-2 text-gray-500",
  },
} as const;

function Stats({ s, a }: { s: StatsSection; a: AccentClasses }) {
  const tile = statTiles[s.tile];

  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading className={s.headingWidth && headingWidths[s.headingWidth]}>
          {s.heading}
        </Heading>

        {s.intro && (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            {s.intro}
          </p>
        )}

        <div className={`mt-12 grid gap-4 ${statColumns[s.columns]}`}>
          {s.items.map((item) => (
            <div
              key={item.value + item.label}
              className={`rounded-2xl border border-white/10 bg-white/[0.03] ${tile.box}`}
            >
              <p className={tile.value}>{item.value}</p>
              <p className={tile.label}>{item.label}</p>
            </div>
          ))}
        </div>

        {s.breakdown && (
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <p className={`text-sm uppercase tracking-[0.2em] ${a.text}`}>
              {s.breakdown.title}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-4">
              {s.breakdown.items.map((item) => (
                <div key={item.label}>
                  <p className="text-3xl font-semibold">{item.value}</p>
                  <p className="mt-1 text-sm text-gray-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {s.footnote && (
          <p className="mt-10 max-w-3xl leading-8 text-gray-400">
            {s.footnote}
          </p>
        )}
      </div>
    </section>
  );
}

function Versions({ s, a }: { s: VersionsSection; a: AccentClasses }) {
  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading className="max-w-4xl">{s.heading}</Heading>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {s.versions.map((version) => (
            <div
              key={version.version}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <p className={`text-sm ${a.text}`}>{version.version}</p>
              <p className="mt-4 text-3xl font-semibold">{version.result}</p>
              <p className="mt-4 leading-7 text-gray-400">
                {version.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Panel({ s, a }: { s: PanelSection; a: AccentClasses }) {
  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12">
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading
          className={cx(
            s.headingWidth && headingWidths[s.headingWidth],
            s.tintHeading && a.tint
          )}
        >
          {s.heading}
        </Heading>

        {s.text && (
          <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-400">
            {s.text}
          </p>
        )}

        {s.chips && (
          <div className="mt-10 flex flex-wrap items-center gap-3 text-sm">
            {s.chips.map((chip, index) => (
              <span
                key={`${chip}-${index}`}
                className="rounded-full border border-white/10 px-4 py-2 text-gray-300"
              >
                {chip}
              </span>
            ))}
          </div>
        )}

        {s.specs && (
          <div
            className={
              s.specColumns === 4
                ? "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                : "mt-10 grid gap-4 sm:grid-cols-3"
            }
          >
            {s.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-white/10 p-5"
              >
                <p className="text-sm text-gray-500">{spec.label}</p>
                <p className="mt-2 text-lg font-medium">{spec.value}</p>
              </div>
            ))}
          </div>
        )}

        {s.metricCards && (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {s.metricCards.map((card) => (
              <div
                key={card.kicker}
                className="rounded-2xl border border-white/10 p-7"
              >
                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  {card.kicker}
                </p>
                <p className="mt-4 text-4xl font-semibold">{card.value}</p>
                <p className="mt-3 leading-7 text-gray-400">{card.text}</p>
              </div>
            ))}
          </div>
        )}

        {s.textCards && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {s.textCards.map((card) => (
              <div
                key={card.kicker}
                className="rounded-2xl border border-white/10 p-6"
              >
                <p className="text-sm text-gray-500">{card.kicker}</p>
                <h3 className="mt-3 text-xl font-semibold">{card.title}</h3>
                <p className="mt-4 leading-7 text-gray-400">{card.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Callout({ s, a }: { s: CalloutSection; a: AccentClasses }) {
  return (
    <section className="relative z-10 px-6 py-24">
      <div
        className={`mx-auto max-w-6xl rounded-3xl border p-8 sm:p-12 ${a.callout}`}
      >
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading className="max-w-4xl">{s.heading}</Heading>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-gray-400">
          {s.text}
        </p>
      </div>
    </section>
  );
}

function Reflection({ s, a }: { s: ReflectionSection; a: AccentClasses }) {
  const columns = [
    { title: "Limitations", items: s.limitations },
    { title: "Learnings", items: s.learnings },
  ];

  return (
    <section className="relative z-10 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Eyebrow a={a}>{s.eyebrow}</Eyebrow>
        <Heading className="max-w-4xl">{s.heading}</Heading>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {columns.map((column) => (
            <div
              key={column.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
            >
              <h3 className="text-sm uppercase tracking-[0.2em] text-gray-500">
                {column.title}
              </h3>

              <ul className="mt-6 space-y-5">
                {column.items.map((item) => (
                  <li key={item} className="flex gap-4 leading-7 text-gray-400">
                    <span
                      aria-hidden="true"
                      className={`mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-current ${a.text}`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section({ s, a }: { s: CaseStudySection; a: AccentClasses }) {
  switch (s.kind) {
    case "split":
      return <Split s={s} a={a} />;
    case "steps":
      return <Steps s={s} a={a} />;
    case "stats":
      return <Stats s={s} a={a} />;
    case "versions":
      return <Versions s={s} a={a} />;
    case "panel":
      return <Panel s={s} a={a} />;
    case "callout":
      return <Callout s={s} a={a} />;
    case "reflection":
      return <Reflection s={s} a={a} />;
  }
}

export default function CaseStudy({ study }: { study: CaseStudyData }) {
  const a = accents[study.accent];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Background glow */}
      <div
        className={`pointer-events-none fixed left-1/2 top-[-300px] h-[700px] w-[700px] -translate-x-1/2 rounded-full blur-[160px] ${a.glow}`}
      />

      {/* Navbar */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <Link
          href="/"
          className="text-sm text-gray-400 transition hover:text-white"
        >
          ← Back to Portfolio
        </Link>

        <div className="text-lg font-semibold">
          BT<span className={a.text}>.</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-6 pb-24 pt-20">
        <div className="mx-auto max-w-6xl">
          <p className={`text-sm uppercase tracking-[0.3em] ${a.text}`}>
            {study.eyebrow}
          </p>

          <h1 className="mt-6 max-w-5xl text-5xl font-bold tracking-tight sm:text-7xl">
            {a.title ? (
              <span className={a.title}>{study.title}</span>
            ) : (
              study.title
            )}
            <span className="text-gray-600">{` ${study.subtitle}`}</span>
          </h1>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-gray-400">
            {study.intro}
          </p>

          {study.image && (
            <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              {/* Above the fold and usually the LCP element: load it eagerly. */}
              <Image
                src={study.image.src}
                alt={study.image.alt}
                width={1672}
                height={941}
                sizes="(min-width: 1200px) 1152px, calc(100vw - 48px)"
                loading="eager"
                fetchPriority="high"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          {/* Metrics */}
          <div
            className={
              study.heroMetricsLayout === "grid"
                ? "mt-14 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4"
                : "mt-14 flex flex-wrap gap-12 border-t border-white/10 pt-10"
            }
          >
            {study.heroMetrics.map((metric) => (
              <div key={metric.label}>
                <p className="text-4xl font-semibold">{metric.value}</p>
                <p className="mt-2 text-sm text-gray-500">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {study.sections.map((section) => (
        <Section key={section.eyebrow} s={section} a={a} />
      ))}

      {/* Links */}
      <section className="relative z-10 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-4">
          {study.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                link.primary
                  ? "inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-black transition duration-300 hover:scale-105"
                  : `inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-white transition duration-300 hover:bg-white/[0.05] ${a.secondaryHover}`
              }
            >
              {link.label}
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="relative z-10 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow a={a}>Technologies</Eyebrow>

          <div className="mt-8 flex flex-wrap gap-3">
            {study.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      {study.note && (
        <section className="relative z-10 px-6 pb-24">
          <div className="mx-auto max-w-6xl">
            {study.note.variant === "boxed" ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <p className="text-sm leading-7 text-gray-500">
                  {study.note.text}
                </p>
              </div>
            ) : (
              <p className="max-w-3xl text-sm leading-6 text-gray-600">
                {study.note.text}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl justify-between text-sm text-gray-600">
          <p>© 2026 Berke Tüylek</p>

          <Link href="/" className="transition hover:text-white">
            Back to Portfolio ↑
          </Link>
        </div>
      </footer>
    </main>
  );
}
