import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import FloatingReviewCard from "@/components/shared/FloatingReviewCard";

export default function Hero({ hero }) {
  const [firstReview, secondReview] = hero.reviews;

  return (
    <section className="relative overflow-hidden bg-black pt-12 pb-0 lg:min-h-[640px] lg:py-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 h-[360px] w-[70%]" stroke="#FF5A00" opacity={0.45} />
      <WireArcs className="bottom-0 left-0 h-[320px] w-[60%] rotate-180" stroke="#FF5A00" opacity={0.3} />

      <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-6 lg:py-0">
        <div className="order-1">
          <h1 className="max-w-[520px] font-display text-4xl font-bold leading-[1.1] text-white md:text-6xl lg:text-[64px]">
            {hero.title.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[460px] text-sm leading-relaxed text-ink lg:text-base">{hero.description}</p>
          <div className="mt-10 flex flex-wrap gap-3 lg:gap-6">
            <Link href={hero.primaryCta.href} className={buttonClassName({ variant: "primary" })}>
              {hero.primaryCta.label}
            </Link>
            <Link href={hero.secondaryCta.href} className={buttonClassName({ variant: "dark" })}>
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative order-2 mx-auto h-[320px] w-full max-w-[420px] md:h-[420px] lg:mx-0 lg:h-full lg:max-w-none">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            loading="eager"
            fetchPriority="high"
            className="absolute bottom-0 left-1/2 h-full w-auto -translate-x-1/2 object-contain lg:left-auto lg:right-0 lg:translate-x-0"
          />
          {firstReview && (
            <FloatingReviewCard
              review={firstReview}
              className="absolute top-[6%] right-0 md:top-[18%] lg:top-[18%]"
            />
          )}
          {secondReview && (
            <FloatingReviewCard
              review={secondReview}
              className="absolute bottom-[8%] left-0 md:bottom-[12%] md:left-[4%] lg:bottom-[12%] lg:left-[-8%]"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
