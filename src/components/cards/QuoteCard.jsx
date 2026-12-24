export default function QuoteCard({ quote }) {
  return (
    <figure className="flex flex-col gap-4 rounded-xl border border-border bg-black p-5 md:flex-row md:gap-6 lg:flex-row">
      {quote.avatar && (
        <img
          src={quote.avatar}
          alt={quote.name}
          loading="lazy"
          className="size-12 shrink-0 rounded-lg object-cover md:size-16 lg:size-[84px]"
        />
      )}
      <div className="min-w-0">
        <blockquote className="text-lg font-medium leading-snug text-white lg:text-xl">{quote.text}</blockquote>
        <figcaption className="mt-5 text-sm">
          <span className="text-white">- {quote.name}</span>
          {quote.role && <span className="text-ink">, {quote.role}</span>}
        </figcaption>
      </div>
    </figure>
  );
}
