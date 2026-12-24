import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import StarRating from "@/components/shared/StarRating";
import { cn } from "@/lib/utils";

export default function FloatingReviewCard({ review, className }) {
  return (
    <div
      className={cn(
        "flex w-56 items-start gap-3 rounded-xl border border-white/20 bg-white/15 p-3 shadow-xl shadow-black/40 backdrop-blur-md",
        className
      )}
    >
      <Avatar size="lg" className="shrink-0">
        <AvatarImage src={review.avatar} alt={review.avatarAlt} />
        <AvatarFallback>{review.name[0]}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <StarRating rating={review.rating} size={12} />
        <p className="mt-1.5 text-xs text-white">{review.quote}</p>
        <p className="mt-1.5 text-[10px] font-semibold text-white">
          {[review.name, review.role].filter(Boolean).join(" | ")}
        </p>
      </div>
    </div>
  );
}
