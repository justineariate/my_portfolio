import { useEffect, useRef, useState } from "react";

/**
 * React Bits style "ScrollReveal"
 * Fades + slides content into view when it enters the viewport.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 700,
  distance = 24,
  direction = "up",
  blur = true,
  once = true,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const axis =
    direction === "left" || direction === "right"
      ? { x: direction === "left" ? -distance : distance, y: 0 }
      : { x: 0, y: direction === "down" ? -distance : distance };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translate3d(0, 0, 0)"
          : `translate3d(${axis.x}px, ${axis.y}px, 0)`,
        filter: blur && !visible ? "blur(8px)" : "blur(0px)",
        transition: `opacity ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter ${duration}ms ease ${delay}ms`,
        willChange: "opacity, transform, filter",
      }}
    >
      {children}
    </div>
  );
}
