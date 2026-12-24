import { Calendar } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { formatDate } from "@/lib/formatDate";

export default function PostMeta({ category, date, author }) {
  const dateLabel = formatDate(date, { month: "long", day: "numeric", year: "numeric" });

  return (
    <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:gap-4 lg:mt-0 lg:ml-8 lg:shrink-0 lg:gap-6">
      <div className="flex items-center gap-4 lg:gap-6">
        <span className="inline-flex h-11 items-center rounded-md border border-[#2A2A2A] bg-[#1A1A1A] px-4 text-xs text-white lg:h-14 lg:px-6 lg:text-lg">
          {category}
        </span>
        <span className="flex items-center gap-2 text-sm whitespace-nowrap text-white lg:text-lg">
          <Calendar size={18} className="text-[#BFBFBF]" aria-hidden="true" />
          <time dateTime={date}>{dateLabel}</time>
        </span>
      </div>

      <p className="flex items-center gap-2 text-sm text-white lg:text-base">
        <Avatar className="size-7 lg:size-8">
          <AvatarImage src={author.avatar} alt="" />
          <AvatarFallback>{author.name[0]}</AvatarFallback>
        </Avatar>
        By {author.name}
      </p>
    </div>
  );
}
