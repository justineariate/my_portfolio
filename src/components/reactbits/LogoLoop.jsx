/**
 * React Bits style "LogoLoop"
 * An infinite, seamless marquee of logos / chips.
 */
export function LogoLoop({
  items = [],
  duration = 40,
  reverse = false,
  className = "",
}) {
  const track = [...items, ...items];

  return (
    <div
      className={`group/loop relative overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
      }}
    >
      <div
        className={`flex w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover/loop:[animation-play-state:paused] motion-reduce:animate-none`}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            aria-hidden={index >= items.length}
            className="mx-1.5 flex shrink-0 items-center gap-2 rounded-xl border border-border/70 bg-card/70 px-4 py-2.5 shadow-sm backdrop-blur-sm transition-colors duration-300 hover:border-neutral-300 dark:hover:border-neutral-700"
          >
            <img
              src={item.logo}
              alt=""
              loading="lazy"
              className={`h-5 w-5 object-contain ${item.darkInvert ? "dark:invert" : ""}`}
            />
            <span className="whitespace-nowrap text-sm font-medium text-foreground">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
