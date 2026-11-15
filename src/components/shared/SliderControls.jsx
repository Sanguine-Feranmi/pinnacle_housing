"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SliderControls({
  current,
  total,
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  prevLabel = "Previous",
  nextLabel = "Next",
  className = "",
}) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <span className="text-sm">
        <span className="font-bold text-white">{String(current).padStart(2, "0")}</span>
        <span className="text-muted-foreground">/{String(total).padStart(2, "0")}</span>
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="dark"
          className="h-9 w-9 rounded-md p-0 disabled:opacity-40"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label={prevLabel}
        >
          <ArrowLeft size={16} />
        </Button>
        <Button
          variant="dark"
          className="h-9 w-9 rounded-md p-0 disabled:opacity-40"
          onClick={onNext}
          disabled={!canNext}
          aria-label={nextLabel}
        >
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
