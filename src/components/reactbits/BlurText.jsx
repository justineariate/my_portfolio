import { useEffect, useRef, useState } from "react";

/**
 * React Bits style "BlurText"
 * Reveals a heading word by word with a blur + rise stagger.
 */
export function BlurText({
  text,
  className = "",
  as: Tag = "p",
  delay = 55,
  duration = 700,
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block"
          style={{
            opacity: visible ? 1 : 0,
            filter: visible ? "blur(0px)" : "blur(12px)",
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: `opacity ${duration}ms ease ${i * delay}ms, filter ${duration}ms ease ${i * delay}ms, transform ${duration}ms cubic-bezier(0.22,1,0.36,1) ${i * delay}ms`,
            willChange: "opacity, transform, filter",
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
}
