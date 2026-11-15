export default function FourPetalFlower({ className = "size-7" }) {
  return (
    <svg viewBox="0 0 28 28" fill="#FF5A00" className={className} aria-hidden="true">
      <path d="M14 1c3 4-1 8 0 13 1-5-3-9 0-13Z" />
      <path d="M14 27c-3-4 1-8 0-13-1 5 3 9 0 13Z" />
      <path d="M1 14c4-3 8 1 13 0-5 1-9-3-13 0Z" />
      <path d="M27 14c-4 3-8-1-13 0 5-1 9 3 13 0Z" />
      <circle cx="14" cy="14" r="3.2" />
    </svg>
  );
}
