import Container from "@/components/shared/Container";
import BoneDots from "@/components/shared/icons/BoneDots";
import FaqItem from "@/components/cards/FaqItem";
import { faqs } from "@/data/homepage";
import { cn } from "@/lib/utils";

export default function FAQ({ className = "py-16 md:py-20 lg:py-28" }) {
  return (
    <section id="faq" aria-labelledby="faq-heading" className={cn("scroll-mt-20 bg-black", className)}>
      <Container>
        <div className="flex items-center gap-3">
          <BoneDots />
          <h2
            id="faq-heading"
            className="font-display text-2xl font-bold text-white md:text-4xl md:leading-tight lg:text-5xl"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-black p-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <FaqItem key={faq.id} faq={faq} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
