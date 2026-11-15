import { Star, StarHalf } from "lucide-react";

export default function StarRating({ rating, size = 14, className = "" }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.25 && rating - full < 0.75;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className={`flex items-center gap-0.5 ${className}`} role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: full }).map((_, i) => (
        <Star key={`full-${i}`} size={size} className="fill-gold text-gold" aria-hidden="true" />
      ))}
      {hasHalf && <StarHalf size={size} className="fill-gold text-gold" aria-hidden="true" />}
      {Array.from({ length: empty }).map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-gold/30" aria-hidden="true" />
      ))}
    </div>
  );
}
