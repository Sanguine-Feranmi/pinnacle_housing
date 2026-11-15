import { cn } from "@/lib/utils";

export default function InfoChip({ href, children, className, ...props }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-11 items-center rounded-md border border-[#2A2A2A] bg-[#1A1A1A] px-5 text-sm text-white/90 transition-colors duration-150 hover:bg-[#262626] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
