import { useEffect } from "react";
import { portfolio } from "../data/portfolio";
import { MailIcon, PhoneIcon, SocialIcon } from "./Footer";

export function ContactModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const { contact, name } = portfolio;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/60 px-6 py-5">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
              Let's talk
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground">
              {name}
            </h2>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              I'm open to collaborations, internships, and new projects.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/60 text-neutral-500 transition-all duration-200 hover:bg-neutral-900/[0.06] hover:text-foreground dark:hover:bg-white/10"
          >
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
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="space-y-3 px-6 py-5">
          <a
            href={`mailto:${contact.email}`}
            className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm dark:hover:border-neutral-700"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900/[0.05] text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
              <MailIcon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
                Email
              </span>
              <span className="block truncate text-sm font-medium text-foreground">
                {contact.email}
              </span>
            </span>
          </a>

          <a
            href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
            className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm dark:hover:border-neutral-700"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900/[0.05] text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
              <PhoneIcon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
                Phone
              </span>
              <span className="block truncate text-sm font-medium text-foreground">
                {contact.phone}
              </span>
            </span>
          </a>

          <div className="pt-1">
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
              Socials
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/70 px-3 py-2 text-xs font-medium text-neutral-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:text-foreground hover:shadow-sm dark:text-neutral-300 dark:hover:border-neutral-700"
                >
                  <SocialIcon name={social.icon} />
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 px-6 py-4">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
          >
            <MailIcon className="h-4 w-4" />
            Send an email
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
