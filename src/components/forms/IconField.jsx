import { cn } from "@/lib/utils";

// Wraps an Input / Select / Textarea with a leading lucide icon, per the
// form field tokens (field has pl-10 to leave room for the icon).
export default function IconField({ icon: Icon, align = "center", className, children }) {
  return (
    <div className={cn("relative", className)}>
      <Icon
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-3 size-4 text-[#BFBFBF]",
          align === "center" ? "top-1/2 -translate-y-1/2" : "top-3"
        )}
      />
      {children}
    </div>
  );
}
