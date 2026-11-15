export default function StackedDiamonds({ className = "h-9 w-6" }) {
  return (
    <svg viewBox="0 0 24 36" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="0" width="10" height="10" rx="1.5" fill="#FF5A00" transform="rotate(45 12 5)" />
      <rect x="2" y="16" width="20" height="20" rx="2" fill="#FF5A00" transform="rotate(45 12 26)" />
    </svg>
  );
}
