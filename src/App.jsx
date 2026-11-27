import { useEffect } from "react";
import { useHashRoute } from "./lib/useHashRoute";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Education } from "./components/Education";
import { TechStack } from "./components/TechStack";
import { Projects } from "./components/Projects";
import { ProjectDetail } from "./components/ProjectDetail";
import { Resume } from "./components/Resume";
import { Footer } from "./components/Footer";
import { BackgroundCanvas } from "./components/BackgroundCanvas";

function NotFound() {
  return (
    <section className="flex min-h-screen items-center pb-24 pt-32">
      <div className="mx-auto w-full max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
          This page does not exist.
        </h1>
        <a
          href="#home"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
        >
          Back home
        </a>
      </div>
    </section>
  );
}

export default function App() {
  const route = useHashRoute();
  const isHome = route.page === "home";

  // Scroll to the requested section, or to the top for standalone pages.
  useEffect(() => {
    if (!isHome) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (!route.section) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const frame = requestAnimationFrame(() => {
      const section = document.getElementById(route.section);
      if (!section) return;
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "instant",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [isHome, route.page, route.section, route.slug]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background">
      <BackgroundCanvas />
      <Navbar />
      <main className="relative z-10">
        {isHome && (
          <>
            <Hero />
            <Education />
            <TechStack />
          </>
        )}
        {route.page === "projects" && <Projects />}
        {route.page === "project" && <ProjectDetail slug={route.slug} />}
        {route.page === "resume" && <Resume />}
        {route.page === "not-found" && <NotFound />}
      </main>
      {isHome && <Footer />}
    </div>
  );
}
