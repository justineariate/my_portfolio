import { projects } from "../data/projects";
import { BlurText } from "./reactbits/BlurText";
import { ScrollReveal } from "./reactbits/ScrollReveal";
import { ProjectCover } from "./projects/ProjectCover";
import { ProjectIcon } from "./projects/ProjectIcon";

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function Projects() {
  const isSingle = projects.length === 1;

  return (
    <section id="projects-page" className="relative pb-24 pt-32 md:pb-32 md:pt-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-end">
          <div>
            <ScrollReveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                Projects
              </p>
            </ScrollReveal>
            <BlurText
              as="h1"
              text="Things I've built."
              className="text-[2.4rem] font-bold leading-[1.1] tracking-tight text-foreground md:text-[3.2rem]"
            />
          </div>
          <ScrollReveal delay={180}>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-neutral-500 md:pb-2 dark:text-neutral-400">
              A closer look at the projects I&apos;ve built — the problems they
              solve, what they do, and the decisions behind them.
            </p>
          </ScrollReveal>
        </div>

        <div className={`mt-12 grid gap-5 ${isSingle ? "" : "sm:grid-cols-2"}`}>
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.slug}
              delay={Math.min(index * 90, 360)}
              direction="up"
              className={`h-full ${isSingle ? "mx-auto w-full max-w-3xl" : ""}`}
            >
              <a
                href={`#/projects/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_24px_50px_-26px_rgba(15,23,42,0.4)] dark:hover:border-neutral-700"
              >
                <div className="relative h-48 overflow-hidden border-b border-border/60 sm:h-52">
                  <ProjectCover
                    project={project}
                    compact
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <ProjectIcon
                        icon={project.icon}
                        theme={project.theme}
                        logo={project.logo}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
                          {project.year}
                        </p>
                        <span className="mt-0.5 inline-flex rounded-full bg-neutral-900/[0.05] px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-white/10 dark:text-neutral-400">
                          {project.status}
                        </span>
                      </div>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/70 text-neutral-500 transition-all duration-300 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:border-neutral-100 dark:group-hover:bg-neutral-100 dark:group-hover:text-neutral-900">
                      <ArrowUpRight />
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag.name}
                        className="inline-flex items-center gap-1 rounded-lg border border-border/70 bg-background/70 px-2 py-1 text-[0.68rem] font-medium text-neutral-600 dark:text-neutral-300"
                      >
                        {tag.logo && (
                          <img
                            src={tag.logo}
                            alt=""
                            loading="lazy"
                            className={`h-3 w-3 object-contain ${
                              tag.darkInvert ? "dark:invert" : ""
                            }`}
                          />
                        )}
                        {tag.name}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="inline-flex items-center rounded-lg border border-dashed border-border/80 px-2 py-1 text-[0.68rem] font-medium text-neutral-400">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium text-foreground">
                    Explore case study
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
