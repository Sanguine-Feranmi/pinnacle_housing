import { Card } from "@/components/ui/card";

export default function FaqItem({ faq }) {
  return (
    <Card className="rounded-lg border border-border bg-card p-3 ring-0 lg:p-4">
      <h3 className="font-display text-base text-white lg:text-lg">{faq.question}</h3>
      <p className="mt-4 text-sm leading-relaxed text-ink">{faq.answer}</p>
    </Card>
  );
}
