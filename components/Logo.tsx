// Open-book + info-badge mark, echoing the Body Manual logo.
// Inherits color via currentColor.
export default function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`fill-none ${className}`}
      aria-hidden="true"
    >
      {/* Left page */}
      <path
        d="M24 13.5C20.5 11 16 10.2 11 10.5c-1 .06-1.7.9-1.7 1.9v19.4c0 1.1.95 1.95 2.05 1.86 4.4-.36 8.7.4 12.65 2.84V13.5z"
        className="fill-current"
      />
      {/* Right page */}
      <path
        d="M24 13.5c3.5-2.5 8-3.3 13-3 1 .06 1.7.9 1.7 1.9v19.4c0 1.1-.95 1.95-2.05 1.86-4.4-.36-8.7.4-12.65 2.84V13.5z"
        className="fill-current"
        opacity="0.82"
      />
      {/* Page lines */}
      <g stroke="#1d2c4a" strokeWidth="1.4" strokeLinecap="round">
        <line x1="13.5" y1="16.5" x2="20.5" y2="18" />
        <line x1="13.5" y1="20.5" x2="20.5" y2="22" />
        <line x1="13.5" y1="24.5" x2="20.5" y2="26" />
      </g>
      {/* Info badge */}
      <circle cx="35.5" cy="13.5" r="6.5" className="fill-current" />
      <circle cx="35.5" cy="10.4" r="1.15" fill="#1d2c4a" />
      <rect x="34.6" y="12.4" width="1.8" height="5" rx="0.9" fill="#1d2c4a" />
    </svg>
  );
}
