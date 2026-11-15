import { cn } from "@/lib/utils";

// Decorative sweeping line pattern reused across Hero, About Banner and the
// CTA banner. `stroke` controls the line color, `opacity` the line opacity.
export default function WireArcs({ className, stroke = "#FF5A00", opacity = 0.4 }) {
  return (
    <svg
      viewBox="0 0 800 600"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
    >
      <g stroke={stroke} strokeOpacity={opacity} strokeWidth="1">
        <path d="M100 0 C 300 100, 500 50, 800 220" />
        <path d="M60 60 C 260 160, 460 110, 760 280" />
        <path d="M20 140 C 220 220, 420 190, 720 360" />
        <path d="M0 260 C 160 340, 360 320, 620 460" />
        <path d="M0 360 C 140 420, 320 420, 540 560" />
      </g>
    </svg>
  );
}
