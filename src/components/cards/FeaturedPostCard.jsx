import Link from "next/link";
import { Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/formatDate";

export default function FeaturedPostCard({ post, imagePriority = false }) {
  return (
    <article className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-black p-4 transition-colors duration-200 hover:border-[#333333] md:flex-row md:gap-6">
      <div className="w-full shrink-0 overflow-hidden rounded-lg md:w-[38%] lg:w-[45%]">
        <img
          src={post.image}
          alt={post.imageAlt}
          loading={imagePriority ? "eager" : "lazy"}
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none md:aspect-[5/7] lg:aspect-[1.07/1]"
        />
      </div>

      <div className="flex flex-1 flex-col py-1">
        <Badge
          variant="outline"
          className="w-fit rounded-md border-input bg-secondary px-2 py-1 text-[10px] text-white"
        >
          {post.category}
        </Badge>

        <h3 className="mt-4 font-display text-lg text-white lg:mt-5 lg:text-xl">
          <Link href={post.href}>{post.title}</Link>
        </h3>

        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink md:line-clamp-none lg:line-clamp-none">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-muted-foreground" aria-hidden="true" />
            <time dateTime={post.date} className="text-xs text-muted-foreground">
              {formatDate(post.date)}
            </time>
          </div>
          <Link
            href={post.href}
            aria-label={`Read more about ${post.title}`}
            className="text-xs text-white underline underline-offset-4 hover:text-brand"
          >
            Read More...
          </Link>
        </div>
      </div>
    </article>
  );
}
