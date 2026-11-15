import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// align="left" (default): icon+title left, description max-w-[540px], optional
// action button to the right on lg (Featured Projects / Latest News).
// align="center-lg": left-aligned below lg, centered at lg (Our experienced team).
// headingAs: the heading tag to render ("h2" default; "h1" for the Projects page).
export default function SectionHeader({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  action,
  id,
  align = "left",
  headingAs: Heading = "h2",
  descriptionClassName = "mt-4 max-w-[540px] text-sm leading-relaxed text-ink lg:text-base",
}) {
  const centerLg = align === "center-lg";

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-6",
        centerLg ? "lg:items-center" : "justify-between lg:flex-row lg:items-end"
      )}
    >
      <div className={centerLg ? "lg:mx-auto" : undefined}>
        <div className={cn("flex items-center gap-3", centerLg && "lg:justify-center")}>
          {icon}
          <Heading id={id} className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
            {title}
          </Heading>
        </div>
        {description && (
          <p className={cn(descriptionClassName, centerLg && "lg:mx-auto lg:max-w-[460px] lg:text-center")}>
            {description}
          </p>
        )}
      </div>
      {action ??
        (actionLabel && (
          <Button variant="dark" onClick={onAction}>
            {actionLabel}
          </Button>
        ))}
    </div>
  );
}
