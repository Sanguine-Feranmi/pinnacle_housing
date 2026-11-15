import Container from "@/components/shared/Container";
import StackedDiamonds from "@/components/shared/icons/StackedDiamonds";
import RatingSummary from "@/components/shared/RatingSummary";
import TestimonialCard from "@/components/cards/TestimonialCard";
import { testimonials, ratingSummary } from "@/data/homepage";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-20 bg-black py-16 text-center md:py-20 lg:py-28"
    >
      <Container>
        <div className="flex items-center justify-center gap-3">
          <h2 id="testimonials-heading" className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
            What Our Clients Say
          </h2>
          <StackedDiamonds />
        </div>
        <p className="mx-auto mt-4 max-w-[460px] text-sm text-ink">
          At Pinnacle, we&apos;re not just building structures - we&apos;re building relationships. Here&apos;s what
          some of our satisfied clients have to say about their experience with us.
        </p>
        <RatingSummary
          avatars={ratingSummary.avatars}
          rating={ratingSummary.rating}
          label={ratingSummary.label}
          className="mt-6 justify-center"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 text-left lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              className={testimonial.desktopOnly ? "hidden lg:flex" : undefined}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
