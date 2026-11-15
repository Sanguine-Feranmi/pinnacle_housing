export default function BoneDots({ className = "size-7" }) {
  return (
    <svg viewBox="0 0 28 28" fill="#FF5A00" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="5" />
      <circle cx="20" cy="20" r="5" />
      <rect x="11.5" y="12.5" width="5" height="3" rx="1.5" transform="rotate(45 14 14)" />
    </svg>
  );
}
