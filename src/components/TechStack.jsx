import { portfolio } from "../data/portfolio";
import { BlurText } from "./reactbits/BlurText";
import { GlareHover } from "./reactbits/GlareHover";
import { LogoLoop } from "./reactbits/LogoLoop";
import { ScrollReveal } from "./reactbits/ScrollReveal";

const { marquee, icons, groups } = portfolio.techStack;
const logoByName = new Map([
  ...marquee.map((item) => [item.name, item]),
  ...Object.entries(icons),
]);

export function TechStack() {
  return (
    <section id="tech" className="relative py-24 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-10 grid gap-5 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <ScrollReveal>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
                Tech Stack
              </p>
            </ScrollReveal>
            <BlurText
              as="h2"
              text="Tools I build with."
              className="text-[2rem] font-bold leading-[1.15] tracking-tight text-foreground md:text-[2.5rem]"
            />
          </div>
          <ScrollReveal delay={180}>
            <p className="max-w-md text-[0.98rem] leading-relaxed text-neutral-500 md:pb-2 dark:text-neutral-400">
              A small, deliberate toolkit. I pick tools that help me ship real
              products quickly — and keep them readable long after launch.
            </p>
          </ScrollReveal>
        </div>

        {/* Infinite marquee — React Bits LogoLoop */}
        <ScrollReveal delay={120} blur={false}>
          <LogoLoop
            items={marquee}
            duration={46}
            className="mb-6 rounded-2xl border border-border/60 bg-card/40 py-4 backdrop-blur-sm"
          />
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-2">
          {groups.map((group, index) => (
            <ScrollReveal
              key={group.title}
              delay={index * 120}
              direction="up"
              className="h-full"
            >
              <GlareHover className="h-full rounded-2xl border border-border/70 bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_22px_45px_-24px_rgba(15,23,42,0.35)] dark:hover:border-neutral-700">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((name) => {
                    const tool = logoByName.get(name);
                    return (
                      <li
                        key={name}
                        className="flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/70 px-2.5 py-1.5 text-[0.75rem] font-medium text-neutral-600 transition-colors duration-300 hover:border-neutral-300 hover:text-foreground dark:text-neutral-300 dark:hover:border-neutral-700"
                      >
                        {tool?.logo && (
                          <img
                            src={tool.logo}
                            alt=""
                            loading="lazy"
                            className={`h-3.5 w-3.5 object-contain ${
                              tool.darkInvert ? "dark:invert" : ""
                            }`}
                          />
                        )}
                        {name}
                      </li>
                    );
                  })}
                </ul>
              </GlareHover>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
