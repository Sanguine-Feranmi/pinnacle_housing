import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function ServiceCard({ service }) {
  return (
    <Card className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 ring-0 transition-colors duration-200 hover:border-[#333333]">
      <div className="overflow-hidden rounded-lg">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none md:aspect-[16/7]"
        />
      </div>
      <h3 className="mt-6 font-display text-lg text-white">{service.title}</h3>
      <p className="mt-2 text-xs text-ink md:line-clamp-none lg:text-sm lg:line-clamp-2">{service.description}</p>
      <Link href={service.href} className="mt-4 text-xs text-white underline underline-offset-4 hover:text-brand">
        Learn more...
      </Link>
    </Card>
  );
}
