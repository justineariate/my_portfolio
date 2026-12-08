const icons = {
  chat: (
    <>
      <path d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h8.5a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1-2.25 2.25H10l-4.25 3v-3.32A2.25 2.25 0 0 1 4.5 12.75v-6Z" />
      <path d="M12.6 7.1l.45 1.1 1.1.45-1.1.45-.45 1.1-.45-1.1-1.1-.45 1.1-.45.45-1.1Z" />
    </>
  ),
  document: (
    <>
      <path d="M7 3.75h6.5L18 8.2v12.05H7V3.75Z" />
      <path d="M13.5 3.75V8.2H18" />
      <circle cx="11.8" cy="14" r="2.6" />
      <path d="m13.8 16 1.7 1.7" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16" rx="2" />
      <path d="M9 4.5V3.5A1.5 1.5 0 0 1 10.5 2h3A1.5 1.5 0 0 1 15 3.5v1" />
      <path d="m8.5 12.5 2 2 4-4" />
    </>
  ),
  scanner: (
    <>
      <path d="M4 8V6.5A2.5 2.5 0 0 1 6.5 4H8M16 4h1.5A2.5 2.5 0 0 1 20 6.5V8M20 16v1.5a2.5 2.5 0 0 1-2.5 2.5H16M8 20H6.5A2.5 2.5 0 0 1 4 17.5V16" />
      <path d="M8 8.5v7M10.7 8.5v7M13.3 8.5v7M16 8.5v7" />
    </>
  ),
  church: (
    <>
      <path d="M12 2.5v6M9.5 5.5h5" />
      <path d="M6 21v-7.5l6-4 6 4V21" />
      <path d="M10 21v-4.5h4V21" />
      <path d="M4 21h16" />
    </>
  ),
  map: (
    <>
      <path d="M12 21s6-5.1 6-10.2A6 6 0 0 0 6 10.8C6 15.9 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.1" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="6" rx="1.5" />
      <rect x="4" y="14" width="16" height="6" rx="1.5" />
      <path d="M7.5 7h.01M7.5 17h.01M12 7h4.5M12 17h4.5" />
    </>
  ),
  ar: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="m12 8.5 3 1.75v3.5L12 15.5l-3-1.75v-3.5l3-1.75Z" />
    </>
  ),
  food: (
    <>
      <path d="M4 11.5h16a8 8 0 0 1-16 0Z" />
      <path d="M9 8.5c-1.2-1.3-1.2-2.7 0-4M13 8.5c-1.2-1.3-1.2-2.7 0-4M17 8.5c-1.2-1.3-1.2-2.7 0-4" />
      <path d="M8 19.5h8" />
    </>
  ),
  agents: (
    <>
      <circle cx="12" cy="5" r="2.1" />
      <circle cx="5.5" cy="18" r="2.1" />
      <circle cx="18.5" cy="18" r="2.1" />
      <path d="M12 7.1v4.2M10.4 12.7 6.9 16.3M13.6 12.7l3.5 3.6" />
      <circle cx="12" cy="12.2" r="1.2" />
    </>
  ),
};

export function ProjectIcon({ icon, theme, size = "md", logo = null }) {
  const isLarge = size === "lg";

  if (logo) {
    return (
      <span
        className={`inline-flex shrink-0 overflow-hidden rounded-full border border-white/80 bg-white shadow-sm ${
          isLarge ? "h-16 w-16" : "h-11 w-11"
        }`}
        aria-hidden="true"
      >
        <img src={logo} alt="" className="h-full w-full object-cover" />
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center text-white shadow-sm ${
        isLarge ? "h-16 w-16 rounded-2xl" : "h-11 w-11 rounded-xl"
      }`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={isLarge ? 1.6 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={isLarge ? "h-8 w-8" : "h-5 w-5"}
      >
        {icons[icon] || icons.chat}
      </svg>
    </span>
  );
}
