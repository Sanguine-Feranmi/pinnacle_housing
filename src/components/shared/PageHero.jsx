import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import { cn } from "@/lib/utils";

// Shared hero used by the About page (2 images -> split grid), the Service
// detail pages (1 image -> single full-width image) and the Contact page
// (layout="stacked": paragraph under the title instead of beside it).
export default function PageHero({
  title,
  description,
  images,
  descriptionMaxWidthClass = "lg:max-w-[600px]",
  layout = "split",
}) {
  const [image1, image2] = images;
  const stacked = layout === "stacked";

  const heading = (
    <h1 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-[56px]">
      {title.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </h1>
  );

  const paragraph = (
    <p
      className={cn(
        "mt-4 text-sm leading-relaxed text-ink lg:text-base",
        stacked ? "mt-5 lg:mt-6" : "md:mt-6 lg:mt-0",
        descriptionMaxWidthClass
      )}
    >
      {description}
    </p>
  );

  return (
    <section className="relative overflow-hidden bg-black pt-20 pb-16 lg:pt-28 lg:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 z-0 h-[320px] w-[70%]" stroke="#FF5A00" opacity={0.4} />

      <Container className="relative z-10">
        {stacked ? (
          <>
            {heading}
            {paragraph}
          </>
        ) : (
          <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
            {heading}
            {paragraph}
          </div>
        )}

        {stacked ? (
          <img
            src={image1.src}
            alt={image1.alt}
            loading="eager"
            className="mt-8 aspect-[4/3] w-full rounded-xl object-cover md:aspect-[1.15/1] lg:mt-10 lg:aspect-[2.2/1]"
          />
        ) : images.length >= 2 ? (
          <div className="mt-10 flex flex-col gap-3 md:mt-12 md:grid md:grid-cols-2 md:gap-2 lg:h-[420px] lg:grid-cols-[2.55fr_1fr] lg:gap-2">
            <img
              src={image1.src}
              alt={image1.alt}
              loading="eager"
              className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[5/7] md:object-[60%_center] lg:aspect-auto lg:h-full lg:w-full"
            />
            <img
              src={image2.src}
              alt={image2.alt}
              loading="eager"
              className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[5/7] lg:aspect-auto lg:h-full lg:w-full"
            />
          </div>
        ) : (
          <img
            src={image1.src}
            alt={image1.alt}
            loading="eager"
            className="mt-10 aspect-[7/5] w-full rounded-xl object-cover md:aspect-[16/9] lg:mt-14 lg:aspect-[2.05/1]"
          />
        )}
      </Container>
    </section>
  );
}
