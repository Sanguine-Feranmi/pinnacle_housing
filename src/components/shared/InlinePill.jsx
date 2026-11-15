export default function InlinePill() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[0.45em] w-[1em] -translate-y-[0.05em] rounded-full bg-black align-middle"
    >
      <span className="absolute inset-x-[15%] top-1/2 h-[1px] -translate-y-1/2 bg-gradient-to-r from-white/10 via-white/60 to-brand/60" />
    </span>
  );
}
