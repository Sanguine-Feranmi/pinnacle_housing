import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export default function TestimonialCard({ testimonial, className }) {
  return (
    <figure
      className={cn(
        "flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:flex-row md:gap-6 lg:flex-row",
        className
      )}
    >
      <Avatar className="size-10 shrink-0 rounded-lg md:size-12 lg:size-[68px]">
        <AvatarImage src={testimonial.avatar} alt={testimonial.name} className="rounded-lg" />
        <AvatarFallback className="rounded-lg">{testimonial.name[0]}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <blockquote className="text-base font-medium leading-snug text-white lg:text-lg">
          {testimonial.quote}
        </blockquote>
        <figcaption className="mt-6 text-xs text-ink">
          - {[testimonial.name, testimonial.role, testimonial.company].filter(Boolean).join(", ")}
        </figcaption>
      </div>
    </figure>
  );
}
