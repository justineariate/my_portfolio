import { portfolio } from "../data/portfolio";
import { resume, resumeFile } from "../data/resume";
import { ScrollReveal } from "./reactbits/ScrollReveal";
import { SocialIcon } from "./Footer";

function DownloadIcon() {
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
      <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 19h14" />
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
      <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3"
      aria-hidden="true"
    >
      <path d="M6.5 3.5h-2A1.5 1.5 0 0 0 3 5.2 16.8 16.8 0 0 0 18.8 21a1.5 1.5 0 0 0 1.7-1.5v-2a1.5 1.5 0 0 0-1.2-1.5l-2.6-.5a1.5 1.5 0 0 0-1.5.6l-.9 1.2a12.5 12.5 0 0 1-5.6-5.6l1.2-.9a1.5 1.5 0 0 0 .6-1.5l-.5-2.6a1.5 1.5 0 0 0-1.5-1.2Z" />
    </svg>
  );
}

function MailIcon({ className = "h-3 w-3" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 7.6 5.4a1.6 1.6 0 0 0 1.8 0L20.5 7" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-3"
      aria-hidden="true"
    >
      <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
      <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" />
    </svg>
  );
}

function SheetSection({ title, children }) {
  return (
    <section className="mt-6 first:mt-0">
      <h2 className="border-b border-neutral-300 pb-1 text-[0.95rem] font-semibold leading-none tracking-[0.01em] text-[#1b1b1b]">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function ResumeEntry({ title, period, subtitle, bullets }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h3 className="text-[0.98rem] font-semibold text-[#1b1b1b]">
          {title}
        </h3>
        <span className="text-[0.82rem] font-medium text-neutral-700">
          {period}
        </span>
      </div>
      {subtitle && (
        <p className="text-[0.83rem] italic text-neutral-600">{subtitle}</p>
      )}
      <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[0.83rem] leading-relaxed text-neutral-700 marker:text-neutral-400">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function ResumeSheet() {
  const telHref = `tel:${resume.contact.phone.replace(/[^+\d]/g, "")}`;

  return (
    <article className="resume-sheet mx-auto w-full max-w-[820px] bg-white px-7 py-10 text-[#1b1b1b] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.6)] sm:px-12 sm:py-12 md:px-14">
      {/* Header */}
      <header className="text-center">
        <h1
          className="text-[1.85rem] font-semibold leading-tight tracking-[0.13em] text-[#171717] sm:text-[2.2rem]"
          style={{ fontVariantCaps: "small-caps" }}
        >
          {portfolio.name}
        </h1>
        <p className="mt-1 text-[0.84rem] text-neutral-600">
          {resume.contact.location}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[0.8rem] text-neutral-700">
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-black"
          >
            <PhoneIcon />
            {resume.contact.phone}
          </a>
          <span aria-hidden="true" className="text-neutral-300">
            |
          </span>
          <a
            href={`mailto:${resume.contact.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-black"
          >
            <MailIcon />
            {resume.contact.email}
          </a>
          {resume.contact.links.map((link) => (
            <span
              key={link.label}
              className="inline-flex items-center gap-1.5"
            >
              <span aria-hidden="true" className="text-neutral-300">
                |
              </span>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 underline underline-offset-2 transition-colors hover:text-black"
              >
                <LinkIcon />
                {link.label}
              </a>
            </span>
          ))}
        </div>

        <p className="mx-auto mt-4 max-w-[44rem] text-[0.84rem] italic leading-relaxed text-neutral-600">
          {resume.summary}
        </p>
      </header>

      <div className="mt-7">
        <SheetSection title="Education">
          <div className="space-y-4">
            {resume.education.map((entry) => (
              <ResumeEntry
                key={entry.school}
                title={entry.school}
                period={entry.period}
                subtitle={`${entry.degree} · ${entry.location}`}
                bullets={entry.bullets}
              />
            ))}
          </div>
        </SheetSection>

        <SheetSection title="Experience">
          <div className="space-y-4">
            {resume.experience.map((entry) => (
              <ResumeEntry
                key={entry.role}
                title={entry.role}
                period={entry.period}
                subtitle={entry.company}
                bullets={entry.bullets}
              />
            ))}
          </div>
        </SheetSection>

        <SheetSection title="Selected Projects">
          <div className="space-y-4">
            {resume.projects.map((project) => (
              <ResumeEntry
                key={project.name}
                title={project.name}
                period={project.period}
                subtitle={`${project.subtitle} · ${project.stack}`}
                bullets={project.bullets}
              />
            ))}
          </div>
        </SheetSection>

        <SheetSection title="Technical Skills">
          <dl className="grid gap-x-5 gap-y-1.5 text-[0.83rem] leading-relaxed sm:grid-cols-[9rem_1fr]">
            {resume.skills.map((group) => (
              <div key={group.label} className="contents">
                <dt className="font-semibold text-[#1b1b1b]">{group.label}</dt>
                <dd className="text-neutral-700">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </SheetSection>
      </div>
    </article>
  );
}

export function Resume() {
  return (
    <section
      id="resume-page"
      className="relative pb-20 pt-32 md:pb-24 md:pt-36"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <ScrollReveal>
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                Resume
              </p>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <h1 className="text-[2.4rem] font-bold leading-[1.1] tracking-tight text-foreground md:text-[3rem]">
                {portfolio.name}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <p className="mt-2 text-[1.05rem] text-neutral-600 dark:text-neutral-300 md:text-[1.2rem]">
                {resume.headline}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={220}>
              <p className="mt-2 text-[0.95rem] text-neutral-500 dark:text-neutral-400">
                Last Updated: {resume.updated}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={260} direction="left" distance={14}>
            <div className="flex flex-col gap-2 pb-1 sm:flex-row md:pb-2">
              <a
                href={resumeFile.path}
                download={resumeFile.name}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/30 active:translate-y-0 active:scale-[0.98] dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
              >
                <DownloadIcon />
                Download PDF
              </a>
              <a
                href={resumeFile.path}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 active:translate-y-0 active:scale-[0.98] dark:border-neutral-700 dark:hover:border-neutral-600"
              >
                <ExternalIcon />
                Open in New Tab
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Scrollable document preview */}
        <ScrollReveal delay={320} className="mt-9">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[20px] border border-neutral-700/70 bg-[#262626] shadow-[0_32px_80px_-30px_rgba(15,23,42,0.55)]">
              <div
                role="region"
                aria-label="Resume preview — scroll to read"
                tabIndex={0}
                className="resume-scroll relative h-[72vh] min-h-[520px] max-h-[900px] overflow-y-auto overscroll-contain scroll-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
              >
                <div className="px-3 py-4 sm:px-10 sm:py-7">
                  <ResumeSheet />
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Contact & social links */}
        <ScrollReveal delay={400} className="mt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
              Get in touch
            </p>
            <h2 className="text-[1.6rem] font-bold leading-tight tracking-tight text-foreground sm:text-[2rem]">
              Let's work together
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-neutral-500 dark:text-neutral-400">
              Reach out for collaborations, internships, or just a chat.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${portfolio.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
              >
                <MailIcon className="h-4 w-4" />
                Email me
              </a>
              {portfolio.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg dark:border-neutral-700 dark:hover:border-neutral-600"
                >
                  <SocialIcon name={social.icon} />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
