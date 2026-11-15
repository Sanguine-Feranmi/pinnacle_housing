"use client";

import { useReadingProgress } from "@/hooks/useReadingProgress";
import { cn } from "@/lib/utils";

export default function ReadProgress({ articleRef, minutes, className }) {
  const progress = useReadingProgress(articleRef);

  return (
    <div className={className}>
      <h2 className="font-display text-lg font-semibold text-white lg:text-xl">{minutes}min Read</h2>
      <div
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#1F1F1F]"
      >
        <div
          className={cn("h-full rounded-full bg-brand transition-[width] duration-150", "motion-reduce:transition-none")}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
