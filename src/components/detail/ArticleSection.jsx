import ArticleImages from "@/components/detail/ArticleImages";
import InlineText from "@/components/shared/InlineText";
import { cn } from "@/lib/utils";

const LINK_CLASS = "text-white underline underline-offset-4 hover:text-brand";
const text = (value) => [{ type: "text", text: value }];

// Text written in the admin arrives as ordered `blocks`. The built-in
// content has `paragraphs` followed by an optional `list`.
function toBlocks(section) {
  if (section.blocks) return section.blocks;
  return [
    ...section.paragraphs.map((paragraph) => ({ type: "p", children: text(paragraph) })),
    ...(section.list ? [{ type: section.list.ordered ? "ol" : "ul", items: section.list.items.map(text) }] : []),
  ];
}

// A section without a `heading` renders paragraphs only (used for opening
// paragraphs with no heading of their own) and is skipped by any table of
// contents built from the sections list.
export default function ArticleSection({ section, isFirst }) {
  const headingId = section.heading ? `${section.id}-heading` : undefined;

  return (
    <section id={section.id} aria-labelledby={headingId} className="scroll-mt-28">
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

      {toBlocks(section).map((block, i) => {
        if (block.type === "ul" || block.type === "ol") {
          const ListTag = block.type;
          return (
            <ListTag key={i} className={cn("mt-5 space-y-0.5 pl-6", block.type === "ol" ? "list-decimal" : "list-disc")}>
              {block.items.map((item, j) => (
                <li key={j} className="text-sm leading-relaxed text-[#D4D4D4] md:text-base">
                  <InlineText nodes={item} linkClassName={LINK_CLASS} />
                </li>
              ))}
            </ListTag>
          );
        }
        return (
          <p
            key={i}
            className={cn(
              "text-sm leading-relaxed text-[#D4D4D4] md:text-base",
              isFirst && !section.heading && i === 0 ? "mt-0" : "mt-5"
            )}
          >
            <InlineText nodes={block.children} linkClassName={LINK_CLASS} />
          </p>
        );
      })}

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
