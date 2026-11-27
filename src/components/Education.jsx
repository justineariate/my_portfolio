import { portfolio } from '../data/portfolio';
import { BlurText } from './reactbits/BlurText';
import { CountUp } from './reactbits/CountUp';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { SpotlightCard } from './reactbits/SpotlightCard';

export function Education() {
  return (
    <section
      id="education"
      className="relative flex min-h-screen scroll-mt-24 items-center py-28 md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid items-start gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          {/* Left: heading + stats */}
          <div className="md:sticky md:top-32">
            <ScrollReveal>
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400"></p>
            </ScrollReveal>

            <BlurText
              as="h2"
              text="Where curiosity turned into a craft."
              className="mb-7 max-w-md text-[2.2rem] font-bold leading-[1.12] tracking-tight text-foreground md:text-[2.7rem]"
              delay={45}
            />

            <ScrollReveal delay={250}>
              <p className="max-w-md text-[0.98rem] leading-relaxed text-neutral-500 dark:text-neutral-400">
                My journey in IT has always been hands-on — from computer
                networking to developing web systems, mobile apps, and exploring
                AI automation through academic and personal projects. Every step
                taught me something new about how people use technology, and how
                to build it better.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
                {portfolio.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse rounded-2xl border border-border/70 bg-card/60 px-4 py-4 backdrop-blur-sm"
                  >
                    <dt className="mt-1 text-[0.7rem] leading-snug text-neutral-500 dark:text-neutral-400">
                      {stat.label}
                    </dt>
                    <dd className="text-2xl font-semibold tracking-tight text-foreground">
                      <CountUp
                        to={stat.value}
                        suffix={stat.suffix}
                        duration={1400}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>

            <ScrollReveal delay={520}>
              <a
                href="#/projects"
                className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
              >
                See what I built with it
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </ScrollReveal>
          </div>

          {/* Right: timeline cards */}
          <ol className="relative space-y-5">
            <span
              aria-hidden="true"
              className="absolute bottom-10 left-[15px] top-8 w-px bg-gradient-to-b from-neutral-300 via-neutral-200 to-transparent dark:from-neutral-700 dark:via-neutral-800"
            />

            {portfolio.education.map((entry, i) => (
              <li key={entry.school} className="relative pl-11">
                <span
                  aria-hidden="true"
                  className="absolute left-[3px] top-8 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background shadow-sm"
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      entry.status === 'Current'
                        ? 'bg-emerald-500'
                        : 'bg-neutral-400 dark:bg-neutral-600'
                    }`}
                  />
                </span>

                <ScrollReveal delay={i * 120} direction="left" distance={18}>
                  <SpotlightCard className="rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_22px_45px_-24px_rgba(15,23,42,0.35)] dark:hover:border-neutral-700">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${
                          entry.status === 'Current'
                            ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                            : 'bg-neutral-900/[0.05] text-neutral-500 dark:bg-white/10 dark:text-neutral-400'
                        }`}
                      >
                        {entry.status === 'Current' && (
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          </span>
                        )}
                        {entry.status}
                      </span>
                      <span className="text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                      {entry.school}
                    </h3>
                    {entry.degree && (
                      <p className="mt-1 text-sm font-medium text-neutral-500 dark:text-neutral-400">
                        {entry.degree}
                      </p>
                    )}
                    <p className="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                      {entry.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {entry.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="rounded-lg border border-border/70 bg-background/70 px-2.5 py-1 text-[0.7rem] font-medium text-neutral-600 dark:text-neutral-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
