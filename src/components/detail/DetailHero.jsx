import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import BackLink from "@/components/detail/BackLink";
import { cn } from "@/lib/utils";

// Shared hero for the Project Details and Blog Details pages. `meta` is a
// caller-provided node (the Project category/address row, or PostMeta).
// `imageArc` adds the desktop-only arc behind the main image's right edge.
export default function DetailHero({
  backLinkHref,
  backLinkLabel,
  title,
  titleClassName = "mt-10 font-display text-[28px] leading-tight font-bold text-white md:text-5xl lg:mt-14 lg:text-[64px]",
  intro,
  meta,
  heroImage,
  heroImageAlt,
  imageArc = false,
  imageAspectClassName = "aspect-[1.27/1] md:aspect-[1.55/1] lg:aspect-[1.9/1]",
}) {
  return (
    <section className="relative overflow-hidden bg-black pt-14 md:pt-20 lg:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 z-0 h-[360px] w-[70%]" stroke="#FF5A00" opacity={0.4} />
      <WireArcs className="top-0 right-0 z-0 hidden h-[260px] w-[35%] lg:block" stroke="#FF5A00" opacity={0.3} />
      {imageArc && (
        <WireArcs
          className="right-0 bottom-[12%] z-0 hidden h-[240px] w-[30%] lg:block"
          stroke="#FF5A00"
          opacity={0.4}
        />
      )}

      <Container className="relative z-10">
        <BackLink href={backLinkHref} label={backLinkLabel} />

        <h1 className={titleClassName}>{title}</h1>

        <div className="mt-6 flex flex-col lg:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[740px] text-sm leading-relaxed text-ink lg:text-base">{intro}</p>
          {meta}
        </div>

        <img
          src={heroImage}
          alt={heroImageAlt}
          loading="eager"
          className={cn("mt-12 w-full rounded-xl object-cover", imageAspectClassName)}
        />
      </Container>
    </section>
  );
}
