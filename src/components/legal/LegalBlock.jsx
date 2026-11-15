import { cn } from "@/lib/utils";

function LegalLink({ child }) {
  return (
    <a
      href={child.href}
      target={child.external ? "_blank" : undefined}
      rel={child.external ? "noopener noreferrer" : undefined}
      className="rounded-sm text-white underline underline-offset-4 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      {child.text}
    </a>
  );
}

function renderChildren(block) {
  if (!block.children) return block.text;

  return block.children.map((child, i) =>
    child.type === "link" ? <LegalLink key={i} child={child} /> : <span key={i}>{child.text}</span>
  );
}

// `compact` is true when this heading directly follows a heading one level
// up (h3 after h2, or h4 after h3), per the design's tighter spacing rule.
export default function LegalBlock({ block, compact }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={block.id}
          className={cn(
            "scroll-mt-24 font-display text-2xl font-bold leading-[1.1] text-white md:text-3xl lg:text-[44px]",
            compact ? "mt-4" : "mt-12 lg:mt-14",
            "mb-4"
          )}
        >
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3
          id={block.id}
          className={cn(
            "scroll-mt-24 font-display text-xl leading-tight font-bold text-[#E5E5E5] md:text-2xl lg:text-[32px]",
            compact ? "mt-4" : "mt-10",
            "mb-6"
          )}
        >
          {block.text}
        </h3>
      );

    case "h4":
      return (
        <h4
          id={block.id}
          className={cn(
            "scroll-mt-24 font-display text-base font-semibold text-[#E5E5E5] md:text-lg lg:text-2xl",
            compact ? "mt-4" : "mt-8",
            "mb-4"
          )}
        >
          {block.text}
        </h4>
      );

    case "ul":
      return (
        <ul className="mt-6 list-disc space-y-2 pl-6 text-sm leading-relaxed font-light text-ink lg:text-base">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );

    case "p":
    default:
      return (
        <p className="mt-6 break-words font-sans text-sm leading-relaxed font-light text-ink lg:text-base">
          {renderChildren(block)}
        </p>
      );
  }
}
