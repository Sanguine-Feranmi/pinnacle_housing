import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import { formatDate } from "@/lib/formatDate";

export default function LegalHero({ title, lastUpdated }) {
  return (
    <section className="relative overflow-hidden bg-black pt-20 pb-14 md:pt-24 md:pb-16 lg:pt-28 lg:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 z-0 h-[360px] w-[80%]" stroke="#FF5A00" opacity={0.4} />
      <WireArcs className="bottom-0 left-0 z-0 h-10 w-full" stroke="#FF5A00" opacity={0.3} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 bg-gradient-to-b from-transparent to-black"
      />

      <Container className="relative z-10 text-center">
        <h1
          id="legal-title"
          className="font-display text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl lg:text-[56px]"
        >
          {title}
        </h1>
        <p className="mt-6 text-sm text-ink lg:mt-8">
          Last updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated, { month: "long", day: "numeric", year: "numeric" })}</time>
        </p>
      </Container>
    </section>
  );
}
