import { cn } from "@/lib/utils";

export default function ArticleImages({ layout, items, aspectClassName }) {
  if (layout === "single") {
    const [image] = items;
    return (
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className={cn("mt-6 w-full rounded-xl object-cover", aspectClassName ?? "aspect-[1.78/1]")}
      />
    );
  }

  const [first, second] = items;

  if (layout === "pair-wide") {
    return (
      <div className="mt-6 flex flex-col gap-2 md:grid md:h-[230px] md:grid-cols-[1.8fr_1fr] md:grid-rows-1 lg:h-[272px]">
        <img src={first.src} alt={first.alt} loading="lazy" className="aspect-[1.4/1] w-full rounded-xl object-cover md:aspect-auto md:h-full md:min-h-0" />
        <img src={second.src} alt={second.alt} loading="lazy" className="aspect-[1.4/1] w-full rounded-xl object-cover md:aspect-auto md:h-full md:min-h-0" />
      </div>
    );
  }

  // pair-equal
  return (
    <div className="mt-6 flex flex-col gap-2 md:grid md:h-[230px] md:grid-cols-2 md:grid-rows-1 lg:h-[272px]">
      <img src={first.src} alt={first.alt} loading="lazy" className="aspect-[1.4/1] w-full rounded-xl object-cover md:aspect-auto md:h-full md:min-h-0" />
      <img src={second.src} alt={second.alt} loading="lazy" className="aspect-[1.4/1] w-full rounded-xl object-cover md:aspect-auto md:h-full md:min-h-0" />
    </div>
  );
}
