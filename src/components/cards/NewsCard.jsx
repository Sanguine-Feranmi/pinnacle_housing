import Link from "next/link";
import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/formatDate";

// imageAspectClassName / badgeMarginClassName / titleClassName / readMoreLabel
// default to the Homepage's original values so existing usage is unaffected;
// the Blog listing page passes its own values for a tighter grid layout.
export default function NewsCard({
  item,
  imageAspectClassName = "aspect-[4/3] md:aspect-[2/1] lg:aspect-[2/1]",
  badgeMarginClassName = "mt-4",
  titleClassName = "mt-3 font-display text-lg text-white",
  readMoreLabel = "Read More...",
}) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-[#333333]">
      <div className="overflow-hidden rounded-lg">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className={cn(
            "w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none",
            imageAspectClassName
          )}
        />
      </div>
      <Badge
        variant="outline"
        className={cn("w-fit rounded-md border-input bg-secondary px-2 py-1 text-[10px] text-white", badgeMarginClassName)}
      >
        {item.category}
      </Badge>
      <h3 className={titleClassName}>
        <Link href={item.href}>{item.title}</Link>
      </h3>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} className="text-muted-foreground" aria-hidden="true" />
          <time dateTime={item.date} className="text-xs text-muted-foreground">
            {formatDate(item.date)}
          </time>
        </div>
        <Link
          href={item.href}
          aria-label={`Read more about ${item.title}`}
          className="text-xs text-white underline underline-offset-4 hover:text-brand"
        >
          {readMoreLabel}
        </Link>
      </div>
    </article>
  );
}
