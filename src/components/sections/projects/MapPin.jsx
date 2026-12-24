import Link from "next/link";
import { cn } from "@/lib/utils";

// Positions itself inside the map image via CSS custom properties (one x/y
// pair per breakpoint; the translate-y offset is half the dot, so the dot's
// center lands exactly on the coordinate), per the design's percentage-based pin coordinates.
export default function MapPin({ project }) {
  const { pin, slug, title } = project;
  if (!pin) return null;

  const { base, md, lg } = pin;
  const fallback = base ?? md;

  const style = {
    "--x": `${fallback.x}%`,
    "--y": `${fallback.y}%`,
    "--x-md": `${md.x}%`,
    "--y-md": `${md.y}%`,
    "--x-lg": `${lg.x}%`,
    "--y-lg": `${lg.y}%`,
  };

  return (
    <Link
      href={`/projects/${slug}`}
      aria-label={`View ${title}`}
      style={style}
      className={cn(
        "group absolute left-[var(--x)] top-[var(--y)] flex max-w-[45%] -translate-x-1/2 translate-y-[calc(-100%+4px)] flex-col items-center gap-1.5 md:left-[var(--x-md)] md:top-[var(--y-md)] lg:left-[var(--x-lg)] lg:top-[var(--y-lg)] lg:translate-y-[calc(-100%+5px)] focus-visible:outline-none",
        !base && "hidden md:flex"
      )}
    >
      <span
        className={cn(
          "rounded-md border border-white/40 bg-white/60 px-2.5 py-1 text-[13px] font-medium whitespace-nowrap text-black shadow-md shadow-black/20 backdrop-blur-md transition-colors duration-150",
          "group-hover:bg-white/85 group-focus-visible:bg-white/85 group-focus-visible:ring-2 group-focus-visible:ring-brand",
          "lg:px-3 lg:py-1.5 lg:text-sm"
        )}
      >
        {title}
      </span>
      <span className="h-2 w-2 rounded-full bg-black ring-2 ring-white/50 transition-colors duration-150 group-hover:bg-brand group-focus-visible:bg-brand lg:h-2.5 lg:w-2.5" />
    </Link>
  );
}
