/**
 * A lightweight, CSS-only product mockup used as the project cover.
 * Keeping it in code means every project has a visual without shipping
 * a pile of screenshots.
 */
export function ProjectCover({ project, compact = false, className = "" }) {
  const { theme, showcase } = project;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${theme.soft} 0%, #ffffff 48%, ${theme.soft2} 100%)`,
      }}
    >
      {/* soft colour blobs */}
      <div
        aria-hidden="true"
        className="absolute -left-16 -top-20 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: theme.accent, opacity: 0.14 }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: theme.accent2, opacity: 0.12 }}
      />

      <div
        className={`relative flex h-full items-center justify-center ${
          compact ? "p-4" : "p-5 sm:p-8 lg:p-10"
        }`}
      >
        <div
          className={`w-full overflow-hidden rounded-xl border border-white/80 bg-white/90 shadow-[0_30px_70px_-32px_rgba(15,23,42,0.45)] backdrop-blur-md ${
            compact ? "max-w-md" : "max-w-2xl"
          }`}
        >
          {/* window chrome */}
          <div className="flex items-center gap-2 border-b border-neutral-200/80 bg-white/80 px-3 py-2">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            </span>
            <span className="mx-auto rounded-full bg-neutral-100 px-2.5 py-0.5 text-[7px] font-medium text-neutral-400">
              {project.title.toLowerCase().replace(/\s+/g, "-")}.app
            </span>
          </div>

          <div className="flex">
            {/* sidebar */}
            {!compact && (
              <div className="hidden w-36 shrink-0 border-r border-neutral-200/80 bg-white/70 p-3 sm:block">
                <div className="flex items-center gap-1.5">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className="h-4 w-4 rounded-md"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                      }}
                    />
                  )}
                  <span className="truncate text-[9px] font-semibold text-neutral-700">
                    {showcase.appName}
                  </span>
                </div>
                <div className="mt-4 space-y-1">
                  {showcase.nav.map((item, index) => (
                    <div
                      key={item}
                      className={`truncate rounded-md px-2 py-1 text-[8px] ${
                        index === 0
                          ? "font-semibold text-neutral-700"
                          : "text-neutral-400"
                      }`}
                      style={
                        index === 0 ? { backgroundColor: theme.soft } : undefined
                      }
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div
                  className="mt-4 rounded-lg p-2"
                  style={{ backgroundColor: theme.soft }}
                >
                  <div className="h-1 w-10 rounded-full bg-white/80" />
                  <div className="mt-1 h-1 w-14 rounded-full bg-white/60" />
                </div>
              </div>
            )}

            {/* app body */}
            <div className={`min-w-0 flex-1 ${compact ? "p-3" : "p-4 sm:p-5"}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  {project.logo ? (
                    <img
                      src={project.logo}
                      alt=""
                      className="h-3.5 w-3.5 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                      }}
                    />
                  )}
                  <span className="truncate text-[8px] font-semibold text-neutral-500">
                    {showcase.appName}
                  </span>
                </div>
                <span
                  className="shrink-0 rounded-full px-1.5 py-0.5 text-[6px] font-semibold"
                  style={{
                    backgroundColor: theme.soft,
                    color: theme.accent,
                  }}
                >
                  {showcase.badge}
                </span>
              </div>

              <h3
                className={`mt-3 font-bold leading-tight tracking-tight text-neutral-900 ${
                  compact ? "text-sm" : "text-lg sm:text-2xl"
                }`}
              >
                {showcase.headline}
              </h3>
              <p
                className={`mt-1 leading-snug text-neutral-500 ${
                  compact ? "line-clamp-1 text-[7px]" : "text-[9px] sm:text-[11px]"
                }`}
              >
                {showcase.caption}
              </p>

              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {showcase.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-md border border-neutral-200/80 bg-white/80 px-1.5 py-1.5"
                  >
                    <p className="truncate text-[6px] font-medium text-neutral-400">
                      {metric.label}
                    </p>
                    <p
                      className={`mt-0.5 truncate font-bold text-neutral-800 ${
                        compact ? "text-[9px]" : "text-[10px] sm:text-xs"
                      }`}
                    >
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {!compact && showcase.panel && (
                <div className="mt-2.5 rounded-md border border-neutral-200/80 bg-white/85 p-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[8px] font-semibold text-neutral-700">
                      {showcase.panel.title}
                    </p>
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[7px] leading-snug text-neutral-400">
                    {showcase.panel.body}
                  </p>
                  <div className="mt-1.5 flex gap-1">
                    {showcase.panel.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full px-1.5 py-0.5 text-[6px] font-medium"
                        style={{
                          backgroundColor: theme.soft,
                          color: theme.accent,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
