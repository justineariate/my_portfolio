import { portfolio } from "../data/portfolio";

const YEAR = new Date().getFullYear();

export function MailIcon({ className = "h-5 w-5" }) {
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

export function PhoneIcon({ className = "h-5 w-5" }) {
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
      <path d="M6.5 3.5h-2A1.5 1.5 0 0 0 3 5.2 16.8 16.8 0 0 0 18.8 21a1.5 1.5 0 0 0 1.7-1.5v-2a1.5 1.5 0 0 0-1.2-1.5l-2.6-.5a1.5 1.5 0 0 0-1.5.6l-.9 1.2a12.5 12.5 0 0 1-5.6-5.6l1.2-.9a1.5 1.5 0 0 0 .6-1.5l-.5-2.6a1.5 1.5 0 0 0-1.5-1.2Z" />
    </svg>
  );
}

function PinIcon({ className = "h-5 w-5" }) {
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
      <path d="M12 21s6.5-5.5 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

function ArrowIcon() {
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
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const socialPaths = {
  github: (
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5V17M7.5 7.5v.01M11.5 17v-3.4c0-1.2.8-2.1 2-2.1s2 .9 2 2.1V17M11.5 10.5V17" />
    </>
  ),
  facebook: (
    <path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.5h-2.5c-2.9 0-4 1.7-4 4.1v1.9H8V12h2.5v9.5H14V12h2.6l.4-3.5H14Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8v.01" />
    </>
  ),
  whatsapp: (
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  ),
};

export function SocialIcon({ name }) {
  const path = socialPaths[name] ?? socialPaths.github;
  const isFilled = name === "github" || name === "facebook" || name === "whatsapp";
  return (
    <svg
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke={isFilled ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}

function ContactRow({ icon, label, value, href, external = false }) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`group flex items-center gap-3 rounded-xl border border-border/70 bg-background/60 px-4 py-3 transition-all duration-300 ${
        href
          ? "hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm dark:hover:border-neutral-700"
          : ""
      }`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-900/[0.05] text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-neutral-500">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-foreground">
          {value}
        </span>
      </span>
    </Tag>
  );
}

export function Footer() {
  const { contact } = portfolio;

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6 pb-8 pt-16 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
          {/* Left: pitch + primary contact */}
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400">
              Contact
            </p>
            <h2 className="max-w-md text-[2rem] font-bold leading-[1.12] tracking-tight text-foreground sm:text-[2.4rem]">
              Have an idea worth building?
            </h2>
            <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-neutral-500 dark:text-neutral-400">
              I&apos;m open to collaborations, internships, and projects where I
              can learn fast and ship something useful. Reach out and let&apos;s
              talk.
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="group mt-7 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:shadow-lg dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white"
            >
              <MailIcon className="h-4 w-4" />
              Say hello
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>

          {/* Right: details + socials */}
          <div className="space-y-3">
            <ContactRow
              icon={<MailIcon />}
              label="Email"
              value={contact.email}
              href={`mailto:${contact.email}`}
            />
            <ContactRow
              icon={<PhoneIcon />}
              label="Phone"
              value={contact.phone}
              href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
            />
            {contact.location && (
              <ContactRow
                icon={<PinIcon />}
                label="Location"
                value={contact.location}
              />
            )}

            <div className="pt-2">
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
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/70 px-3 py-2 text-xs font-medium text-neutral-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:text-foreground hover:shadow-sm dark:text-neutral-300 dark:hover:border-neutral-700"
                  >
                    <SocialIcon name={social.icon} />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-neutral-500 sm:flex-row dark:text-neutral-400">
          <p>
            © {YEAR} {portfolio.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            {/* <span>Built with React &amp; Tailwind CSS</span> */}
            {/* <span aria-hidden="true">·</span> */}
            <a
              href="#home"
              className="font-medium text-neutral-600 transition-colors hover:text-foreground dark:text-neutral-300"
            >
              Back to top
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
