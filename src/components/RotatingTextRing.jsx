import { useEffect, useRef } from "react";

export function RotatingTextRing({
  text = "PLAY • WITH • THE • LANYARD • PLAY • WITH • THE • LANYARD • ",
  className = "",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const SLOW = 9; // degrees per second at rest
    const FAST = 110; // degrees per second while hovered
    let angle = 0;
    let current = SLOW;
    let target = SLOW;
    let last = performance.now();
    let raf = 0;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // smoothly ease the speed toward the target (no jump / no reset)
      current += (target - current) * Math.min(1, dt * 5);
      angle = (angle + current * dt) % 360;
      el.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const enter = () => {
      target = FAST;
    };
    const leave = () => {
      target = SLOW;
    };

    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`select-none ${className}`.trim()}
      style={{ transformOrigin: "center", willChange: "transform" }}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <path
            id="ringPath"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <text
          className="fill-neutral-900 font-semibold uppercase dark:fill-neutral-100"
          style={{ fontSize: "13px", letterSpacing: "3.6px" }}
        >
          <textPath href="#ringPath" startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
