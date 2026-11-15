"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import { notFound } from "@/data/notFound";

export default function NotFoundHero() {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden border-b border-brand/20 bg-black pt-16 pb-28 md:border-b-0 md:pt-20 md:pb-32 lg:pt-28 lg:pb-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 h-1/2 w-[420px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 z-0 h-[260px] w-[55%]" stroke="#FF5A00" opacity={0.35} />
      <WireArcs className="top-0 right-0 z-0 h-[420px] w-[70%] lg:w-[80%]" stroke="#FF5A00" opacity={0.5} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-b from-transparent to-black"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="font-display text-[32px] leading-[1.05] font-bold tracking-tight text-white outline-none md:text-5xl lg:text-[56px]"
        >
          <span className="block">{notFound.code}</span>
          <span className="block">{notFound.title}</span>
        </h1>

        <Link
          href={notFound.ctaHref}
          className={buttonClassName({ variant: "primary", className: "mt-6 h-10 px-4 text-sm md:mt-8 lg:mt-12 lg:h-11" })}
        >
          {notFound.ctaLabel}
        </Link>
      </Container>
    </section>
  );
}
