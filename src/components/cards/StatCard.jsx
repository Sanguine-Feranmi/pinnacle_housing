export default function StatCard({ value, label }) {
  return (
    <dl
      className="flex flex-col-reverse rounded-lg border border-border bg-card px-5 py-3 transition-colors duration-200 hover:border-[#333333]"
      aria-label={`${value} ${label}`}
    >
      <dt className="mt-1 text-sm text-ink">{label}</dt>
      <dd className="font-display text-2xl font-bold text-white lg:text-3xl">{value}</dd>
    </dl>
  );
}
