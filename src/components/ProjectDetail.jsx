import { useEffect, useMemo, useState } from "react";
import { getProject, projects } from "../data/projects";
import { ProjectCover } from "./projects/ProjectCover";
import { ProjectIcon } from "./projects/ProjectIcon";

function BackIcon() {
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
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function ExternalIcon() {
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
      <path d="M14 4h6v6M20 4l-8.5 8.5" />
      <path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h11M4 17h16" />
    </svg>
  );
}

function DownIcon() {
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
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

function TechChip({ tag }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-card/80 px-3 py-2 text-[0.8rem] font-medium text-neutral-700 shadow-sm dark:text-neutral-200">
      {tag.logo && (
        <img
          src={tag.logo}
          alt=""
          loading="lazy"
          className={`h-4 w-4 object-contain ${
            tag.darkInvert ? "dark:invert" : ""
          }`}
        />
      )}
      {tag.name}
    </li>
  );
}

function TableOfContents({ sections, active, onSelect }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
      <div className="flex items-center gap-2.5 px-2 pb-3 text-foreground">
        <MenuIcon />
        <span className="text-sm font-semibold">Contents</span>
      </div>
      <nav aria-label="On this page" className="space-y-1">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSelect(section.id)}
              aria-current={isActive ? "location" : undefined}
              className={`block w-full rounded-xl border px-3 py-2 text-left text-sm transition-colors duration-200 ${
                isActive
                  ? "border-blue-500 bg-blue-50 font-medium text-blue-600 dark:border-blue-400/70 dark:bg-blue-500/10 dark:text-blue-300"
                  : "border-transparent text-neutral-500 hover:bg-neutral-900/[0.03] hover:text-foreground dark:text-neutral-400 dark:hover:bg-white/5"
              }`}
            >
              {section.title}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function ProjectNotFound() {
  return (
    <section className="flex min-h-screen items-center pb-24 pt-32">
      <div className="mx-auto w-full max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
          That project is not here.
        </h1>
        <p className="mt-3 text-neutral-500 dark:text-neutral-400">
          It may have been renamed, or the link is out of date.
        </p>
        <a
          href="#/projects"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
        >
          <BackIcon />
          Back to Projects
        </a>
      </div>
    </section>
  );
}

export function ProjectDetail({ slug }) {
  const project = getProject(slug);
  const [active, setActive] = useState(null);

  const tocSections = useMemo(
    () => project?.sections.filter((section) => section.toc !== false) ?? [],
    [project]
  );

  useEffect(() => {
    if (!project) return;
    const ids = project.sections.map((section) => section.id);

    const onScroll = () => {
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [project]);

  if (!project) return <ProjectNotFound />;

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const handleSelect = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative pb-24 pt-28 md:pt-32">
      <div className="mx-auto w-full max-w-6xl px-6">
        <a
          href="#/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-foreground dark:text-neutral-400"
        >
          <BackIcon />
          Back to Projects
        </a>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-14">
          <div className="min-w-0">
            {/* Header */}
            <div className="flex items-start gap-4 sm:gap-5">
              <ProjectIcon
                icon={project.icon}
                theme={project.theme}
                size="lg"
                logo={project.logo}
              />
              <div className="min-w-0 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h1 className="text-[2.2rem] font-bold leading-[1.05] tracking-tight text-foreground sm:text-[3rem] md:text-[3.4rem]">
                    {project.title}
                  </h1>
                  <span className="rounded-full bg-neutral-900/[0.05] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-neutral-500 dark:bg-white/10 dark:text-neutral-400">
                    {project.status}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-neutral-600 sm:text-[1.15rem] dark:text-neutral-300">
              {project.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400">
              <span className="inline-flex items-center gap-2">
                <CalendarIcon />
                {project.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <ClockIcon />
                {project.readTime}
              </span>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <TechChip key={tag.name} tag={tag} />
              ))}
            </ul>

            <div className="mt-7">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                >
                  <ExternalIcon />
                  View Live
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelect(project.sections[0].id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
                >
                  <DownIcon />
                  Explore Case Study
                </button>
              )}
            </div>

            {/* Cover */}
            <ProjectCover
              project={project}
              className="mt-9 h-[280px] rounded-2xl border border-border/60 sm:h-[360px] lg:h-[430px]"
            />

            {/* Mobile contents */}
            <div className="mt-6 lg:hidden">
              <TableOfContents
                sections={tocSections}
                active={active}
                onSelect={handleSelect}
              />
            </div>

            {/* Article */}
            <article className="mt-6 rounded-2xl border border-border/70 bg-card/90 p-6 shadow-sm backdrop-blur-sm sm:p-9 lg:mt-8 lg:p-11">
              {project.sections.map((section, index) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-28 ${index > 0 ? "mt-12" : ""}`}
                >
                  <h2 className="text-[1.55rem] font-bold tracking-tight text-foreground sm:text-[1.75rem]">
                    {section.title}
                  </h2>

                  <div className="mt-4 space-y-4 text-[0.98rem] leading-[1.8] text-neutral-600 dark:text-neutral-300">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-[0.95rem] leading-relaxed text-neutral-600 dark:text-neutral-300"
                        >
                          <span
                            className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.theme.accent }}
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.type === "stack" && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <TechChip key={tag.name} tag={tag} />
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>

            {/* Footer navigation */}
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
              <a
                href="#/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-foreground dark:text-neutral-400"
              >
                <BackIcon />
                All projects
              </a>
              {projects.length > 1 && nextProject.slug !== project.slug && (
                <a
                  href={`#/projects/${nextProject.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  Next: {nextProject.title}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Desktop contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents
                sections={tocSections}
                active={active}
                onSelect={handleSelect}
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
