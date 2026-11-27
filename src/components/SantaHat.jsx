export function SantaHat({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 37C13.5 25 21 12 33 8.5c9-2.6 16 3.2 15 9.5-.9 5.6-6.4 8.1-9.2 5.2-2.5-2.6-7-2-9 2.1-1.6 3.2-1.1 7.4.1 11.7H12Z"
        fill="#d92b2b"
      />
      <path
        d="M8 36.5c9.4-3.3 28.7-5.5 48 0v9.8c-19.3-4.4-38.6-2.7-48 .2v-10Z"
        fill="#f8fafc"
        stroke="#e2e8f0"
        strokeWidth="1"
      />
      <circle
        cx="49"
        cy="17"
        r="7.5"
        fill="#f8fafc"
        stroke="#e2e8f0"
        strokeWidth="1"
      />
      <path
        d="M17.5 12.5c4.6-4 9.9-5.7 15.5-4.6"
        stroke="#ef4444"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity=".75"
      />
    </svg>
  );
}
