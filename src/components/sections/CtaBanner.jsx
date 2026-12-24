"use client";

import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import ChainLink from "@/components/shared/icons/ChainLink";
import { useSite } from "@/lib/content/SiteContext";

export default function CtaBanner() {
  const { ctaBanner } = useSite();
  // The chain icon sits after the second word.
  const words = ctaBanner.titleLine1.split(" ");

  return (
    <section className="bg-black py-16 md:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl bg-brand py-12 text-center md:py-14 lg:py-20">
          <WireArcs className="top-0 left-0 h-[220px] w-[60%]" stroke="#FFFFFF" opacity={0.2} />
          <WireArcs className="top-0 right-0 h-[220px] w-[50%] -scale-x-100" stroke="#FFFFFF" opacity={0.2} />

          <h2 className="relative font-display text-2xl font-extrabold text-white md:text-4xl lg:text-[64px]">
            {words.slice(0, 2).join(" ")} <ChainLink className="hidden sm:inline-block h-[0.65em] w-[1em]" />{" "}
            {words.slice(2).join(" ")}
            {ctaBanner.titleLine2 && <span className="block">{ctaBanner.titleLine2}</span>}
          </h2>

          <Link
            href={ctaBanner.cta.href}
            className={buttonClassName({ variant: "dark", className: "relative mt-8 bg-black border-black hover:bg-[#111111]" })}
          >
            {ctaBanner.cta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
