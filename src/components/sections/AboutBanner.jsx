import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import InlinePill from "@/components/shared/InlinePill";
import RatingSummary from "@/components/shared/RatingSummary";
import { aboutBanner, ratingSummary } from "@/data/homepage";

export default function AboutBanner() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 overflow-hidden bg-brand py-16 text-center md:py-20 lg:py-28"
    >
      <WireArcs
        className="bottom-0 left-1/2 h-[260px] w-[900px] -translate-x-1/2"
        stroke="#FFFFFF"
        opacity={0.18}
      />

      <img
        src={aboutBanner.interiorImage1}
        alt=""
        loading="lazy"
        className="absolute bottom-16 left-10 hidden h-[220px] w-[180px] rotate-[-12deg] rounded-2xl object-cover opacity-70 mix-blend-multiply lg:block"
      />
      <img
        src={aboutBanner.interiorImage2}
        alt=""
        loading="lazy"
        className="absolute top-16 right-10 hidden h-[220px] w-[180px] rotate-[12deg] rounded-2xl object-cover opacity-70 mix-blend-multiply lg:block"
      />

      <Container className="relative">
        <h2
          id="about-heading"
          className="font-display text-4xl font-extrabold leading-[1.05] text-white md:text-6xl lg:text-[80px]"
        >
          <span className="block">
            We&rsquo;re <InlinePill /> building
          </span>
          <span className="block">communities.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-sm text-white lg:text-base">{aboutBanner.description}</p>
        <Link
          href="/about"
          className={buttonClassName({ variant: "dark", className: "mt-8 bg-[#111111] border-black hover:bg-black" })}
        >
          {aboutBanner.cta}
        </Link>

        <RatingSummary
          avatars={ratingSummary.avatars}
          rating={ratingSummary.rating}
          label={ratingSummary.label}
          className="mt-8 justify-center"
        />
      </Container>
    </section>
  );
}
