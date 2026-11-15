export default function LatticeMark({ className = "size-6" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#FF5A00" />
      <g stroke="#000000" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 18 L10 6" />
        <path d="M8 18 L14 6" />
        <path d="M12 18 L18 6" />
        <path d="M16 18 L20 10" />
      </g>
    </svg>
  );
}
