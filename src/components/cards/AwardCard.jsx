export default function AwardCard({ year, label }) {
  return (
    <div className="rounded-lg border border-border bg-card px-5 py-4 transition-colors duration-200 hover:border-[#333333]">
      <p className="font-display text-2xl font-bold text-white lg:text-3xl">{year}</p>
      <p className="mt-1 text-sm text-white/90">{label}</p>
    </div>
  );
}
