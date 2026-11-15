import ArticleImages from "@/components/detail/ArticleImages";
import { cn } from "@/lib/utils";

// A section without a `heading` renders paragraphs only (used for opening
// paragraphs with no heading of their own) and is skipped by any table of
// contents built from the sections list.
export default function ArticleSection({ section, isFirst }) {
  const headingId = section.heading ? `${section.id}-heading` : undefined;
  const ListTag = section.list?.ordered ? "ol" : "ul";

  return (
    <section id={section.id} aria-labelledby={headingId}>
      {section.heading && (
        <h2
          id={headingId}
          className={cn(
            "mb-5 font-display text-2xl leading-tight font-bold text-white md:text-3xl lg:text-[40px]",
            isFirst ? "mt-0" : "mt-10 lg:mt-8"
          )}
        >
          {section.heading}
        </h2>
      )}

      {section.paragraphs.map((paragraph, i) => (
        <p
          key={i}
          className={cn(
            "text-sm leading-relaxed text-[#D4D4D4] md:text-base",
            isFirst && !section.heading && i === 0 ? "mt-0" : "mt-5"
          )}
        >
          {paragraph}
        </p>
      ))}

      {section.list && (
        <ListTag className={cn("mt-5 space-y-0.5 pl-6", section.list.ordered ? "list-decimal" : "list-disc")}>
          {section.list.items.map((item, i) => (
            <li key={i} className="text-sm leading-relaxed text-[#D4D4D4] md:text-base">
              {item}
            </li>
          ))}
        </ListTag>
      )}

      {section.images && (
        <ArticleImages
          layout={section.images.layout}
          items={section.images.items}
          aspectClassName={section.images.aspectClassName}
        />
      )}
    </section>
  );
}
