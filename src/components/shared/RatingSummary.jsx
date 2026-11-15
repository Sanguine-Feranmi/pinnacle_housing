import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import StarRating from "@/components/shared/StarRating";
import { cn } from "@/lib/utils";

export default function RatingSummary({ avatars, rating, label, className }) {
  return (
    <div className={cn("flex flex-col items-center gap-2 md:flex-row md:gap-3", className)}>
      <div className="flex -space-x-2">
        {avatars.map((src, i) => (
          <Avatar key={src + i} className="ring-2 ring-primary">
            <AvatarImage src={src} alt="" />
            <AvatarFallback>{i + 1}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <div className="flex flex-col items-center gap-1 md:flex-row md:items-center md:gap-2">
        <StarRating rating={rating} size={14} />
        <span className="text-xs text-white/80">{label}</span>
      </div>
    </div>
  );
}
