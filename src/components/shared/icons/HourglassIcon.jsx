export default function HourglassIcon({ className = "h-8 w-6" }) {
  return (
    <svg viewBox="0 0 24 32" fill="#FF5A00" className={className} aria-hidden="true">
      <rect x="2" y="1" width="20" height="3" rx="1.5" />
      <rect x="2" y="28" width="20" height="3" rx="1.5" />
      <path d="M4 4 L20 4 L12 16 Z" />
      <path d="M4 28 L20 28 L12 16 Z" />
    </svg>
  );
}
