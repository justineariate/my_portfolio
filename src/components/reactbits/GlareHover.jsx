/**
 * React Bits style "GlareHover"
 * Adds a diagonal light sweep that glides across the card on hover.
 */
export function GlareHover({ children, className = "" }) {
  return (
    <div className={`glare-hover relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
