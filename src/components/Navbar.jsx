import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";
import { useTheme } from "../lib/useTheme";
import { useHashRoute } from "../lib/useHashRoute";
import { useBackgroundMode, setBackgroundMode } from "../lib/useBackgroundMode";
import { SantaHat } from "./SantaHat";
import { ContactModal } from "./ContactModal";

const seasons = [
  { key: "sun", icon: "✨", mode: "off", label: "Clear" },
  { key: "blossom", icon: "🌸", mode: "blossom", label: "Blossom" },
  { key: "snow", icon: "❄️", mode: "snow", label: "Snow" },
];

const links = [
  { href: "#home", id: "home", label: "About" },
  { href: "#/projects", id: "projects", label: "Projects" },
  { href: "#/resume", id: "resume", label: "Resume" },
];

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="h-5 w-5 text-amber-500"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 text-indigo-500"
      aria-hidden="true"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const route = useHashRoute();
  const backgroundMode = useBackgroundMode();

  const seasonIndex = Math.max(
    0,
    seasons.findIndex((option) => option.mode === backgroundMode)
  );
  const season = seasons[seasonIndex];
  const isDark = theme === "dark";
  const isProjectsRoute =
    route.page === "projects" || route.page === "project";
  const activeLink =
    route.page === "resume"
      ? "resume"
      : isProjectsRoute
        ? "projects"
        : active;
  const isFrozen = season.mode === "snow";

  const applySeason = (index) => setBackgroundMode(seasons[index].mode);

  const cycleSeason = () => applySeason((seasonIndex + 1) % seasons.length);

  // Shrink + frost the pill once the page starts scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy so the active pill follows the section in view
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [route.page]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto w-full transition-all duration-500 ease-out ${
          scrolled ? "px-4 pt-3" : "px-4 pt-4 sm:px-6"
        }`}
      >
        <nav
          className={`relative mx-auto flex items-center justify-between transition-all duration-500 ease-out ${
            scrolled
              ? "h-[68px] max-w-5xl rounded-[22px] border border-white/70 bg-white/70 px-3 shadow-[0_18px_50px_-22px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:px-4 dark:border-white/10 dark:bg-neutral-900/70"
              : "h-[82px] max-w-6xl rounded-[22px] border border-transparent bg-transparent px-1.5 sm:px-2"
          }`}
        >
          {/* Logo + name */}
          <a
            href="#home"
            className="group flex min-w-0 items-center gap-3 rounded-xl pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20"
          >
            <span className="relative shrink-0">
              <img
                src={portfolio.portrait}
                alt={`${portfolio.name} portrait`}
                className="h-10 w-10 rounded-[10px] object-cover ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-11 sm:w-11"
              />
              {isFrozen && (
                <SantaHat className="pointer-events-none absolute -right-4 -top-6 z-10 h-10 w-11 rotate-[10deg] drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] sm:-right-5 sm:-top-7 sm:h-11 sm:w-12" />
              )}
            </span>
            <span className="truncate text-[1.35rem] font-semibold tracking-tight text-foreground sm:text-[1.5rem]">
              {portfolio.name}
            </span>
          </a>

          {/* Center links */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
            {links.map((link) => {
              const isActive = activeLink === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-[0.95rem] font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-neutral-900/[0.06] text-foreground dark:bg-white/10"
                      : "text-neutral-500 hover:bg-neutral-900/[0.04] hover:text-foreground dark:text-neutral-400 dark:hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Dark / light theme */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Light mode" : "Dark mode"}
              className="group flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 active:translate-y-0 active:scale-90 dark:border-neutral-700 dark:bg-neutral-800"
            >
              <span className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
                {isDark ? <SunIcon /> : <MoonIcon />}
              </span>
            </button>

            {/* Background weather (desktop) */}
            <button
              onClick={cycleSeason}
              aria-label={`Background: ${season.label}. Click to change.`}
              title={`Background: ${season.label}`}
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-card/60 text-lg text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-card hover:text-foreground hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 active:translate-y-0 active:scale-90 sm:flex"
            >
              <span className="transition-transform duration-300 hover:rotate-12 hover:scale-110">
                {season.icon}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden h-11 items-center rounded-xl bg-neutral-900 px-4 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/30 active:translate-y-0 active:scale-95 sm:flex sm:px-5 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            >
              Let&apos;s Talk
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white shadow-sm transition-all duration-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 lg:hidden dark:border-neutral-700 dark:bg-neutral-800"
            >
              <span className="relative flex h-4 w-5 flex-col justify-between">
                <span
                  className={`h-[2px] w-full rounded-full bg-foreground transition-all duration-300 ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-full rounded-full bg-foreground transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-full rounded-full bg-foreground transition-all duration-300 ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-white/70 bg-white/90 backdrop-blur-xl transition-all duration-300 lg:hidden dark:border-white/10 dark:bg-neutral-900/90 ${
            menuOpen
              ? "max-h-80 opacity-100 shadow-[0_18px_50px_-22px_rgba(15,23,42,0.35)]"
              : "pointer-events-none max-h-0 border-transparent opacity-0"
          }`}
        >
          <div className="flex flex-col p-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  activeLink === link.id
                    ? "bg-neutral-900/[0.06] text-foreground dark:bg-white/10"
                    : "text-neutral-500 hover:bg-neutral-900/[0.04] hover:text-foreground dark:text-neutral-400 dark:hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="mt-1 flex items-center justify-between rounded-xl px-4 py-2">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500">
                Background
              </span>
              <div className="flex gap-1.5">
                {seasons.map((option, index) => (
                  <button
                    key={option.key}
                    onClick={() => applySeason(index)}
                    aria-label={option.label}
                    aria-pressed={seasonIndex === index}
                    title={option.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-base transition-all duration-300 active:scale-90 ${
                      seasonIndex === index
                        ? "bg-neutral-900/[0.06] ring-1 ring-black/5 dark:bg-white/10 dark:ring-white/10"
                        : "opacity-60 hover:bg-neutral-900/[0.04] hover:opacity-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {option.icon}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setContactOpen(true);
              }}
              className="mt-1 flex items-center justify-between rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white dark:bg-neutral-100 dark:text-neutral-900"
            >
              Let&apos;s Talk
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </header>
    <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
