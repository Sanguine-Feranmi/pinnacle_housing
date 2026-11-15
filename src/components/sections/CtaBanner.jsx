import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import ChainLink from "@/components/shared/icons/ChainLink";
import { ctaBanner } from "@/data/homepage";

export default function CtaBanner() {
  return (
    <section className="bg-black py-16 md:py-20 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-xl bg-brand py-12 text-center md:py-14 lg:py-20">
          <WireArcs className="top-0 left-0 h-[220px] w-[60%]" stroke="#FFFFFF" opacity={0.2} />
          <WireArcs className="top-0 right-0 h-[220px] w-[50%] -scale-x-100" stroke="#FFFFFF" opacity={0.2} />

          <h2 className="relative font-display text-2xl font-extrabold text-white md:text-4xl lg:text-[64px]">
            Let&rsquo;s Build <ChainLink className="hidden sm:inline-block h-[0.65em] w-[1em]" /> Something
            <span className="block">Extraordinary Together</span>
          </h2>

          <Link
            href="/projects"
            className={buttonClassName({ variant: "dark", className: "relative mt-8 bg-black border-black hover:bg-[#111111]" })}
          >
            {ctaBanner.cta}
          </Link>
        </div>
      </Container>
    </section>
  );
}
