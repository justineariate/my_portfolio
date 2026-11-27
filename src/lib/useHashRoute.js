import { useEffect, useState } from "react";

function parseHash(hash) {
  const raw = (hash || "").replace(/^#/, "");

  if (!raw.startsWith("/")) {
    return { page: "home", section: raw || null };
  }

  const [pathname] = raw.split("?");
  const parts = pathname.split("/").filter(Boolean);

  if (parts[0] === "projects") {
    if (parts[1]) {
      return {
        page: "project",
        slug: decodeURIComponent(parts[1]),
      };
    }
    return { page: "projects" };
  }

  if (parts[0] === "resume") {
    return { page: "resume" };
  }

  return { page: "not-found", path: pathname };
}

/**
 * Tiny hash router so the site stays deployable on any static host.
 *
 * #education          -> home, scrolled to the education section
 * #/projects          -> projects index
 * #/projects/<slug>   -> project case study
 * #/resume            -> resume page
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    parseHash(window.location.hash)
  );

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
