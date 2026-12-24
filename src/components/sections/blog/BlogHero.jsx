"use client";

import { useEffect, useState } from "react";
import Container from "@/components/shared/Container";
import WireArcs from "@/components/shared/WireArcs";
import SliderControls from "@/components/shared/SliderControls";
import FeaturedPostCard from "@/components/cards/FeaturedPostCard";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const OPTIONS = { slidesToScroll: 1 };

export default function BlogHero({ title, description, featuredPosts }) {
  const words = title.split(" ");
  const lastWord = words.at(-1);
  const leadingWords = words.slice(0, -1).join(" ");

  const [api, setApi] = useState(null);
  const [selected, setSelected] = useState(0);
  const [total, setTotal] = useState(1);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setSelected(api.selectedScrollSnap());
      setTotal(api.scrollSnapList().length);
    };
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

  return (
    <section className="relative overflow-hidden bg-black pt-20 pb-16 lg:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-0 size-[400px] rounded-full bg-brand/40 blur-[120px]"
      />
      <WireArcs className="top-0 right-0 z-0 h-[480px] w-[85%]" stroke="#FF5A00" opacity={0.4} />

      <Container className="relative z-10">
        <h1 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-white md:text-5xl lg:text-[64px]">
          {leadingWords}
          <br className="md:hidden" /> {lastWord}
        </h1>
        <p className="mt-6 max-w-[560px] text-sm leading-relaxed text-ink md:max-w-[600px] lg:max-w-[560px] lg:text-base">
          {description}
        </p>
      </Container>

      {featuredPosts.length > 0 && (
        <section
          aria-roledescription="carousel"
          aria-label="Featured posts"
          className="relative z-10 mt-10 lg:mt-8"
        >
          <div className="pl-4 sm:pl-6 md:pl-8 lg:pl-16">
            <Carousel setApi={setApi} opts={OPTIONS}>
              <CarouselContent>
                {featuredPosts.map((post, i) => (
                  <CarouselItem key={post.id} className="basis-full md:basis-[93%] lg:basis-[58%]">
                    <FeaturedPostCard post={post} imagePriority={i === 0} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <Container>
            <SliderControls
              className="mt-10"
              current={selected + 1}
              total={total}
              canPrev={selected > 0}
              canNext={selected < total - 1}
              onPrev={() => api?.scrollPrev()}
              onNext={() => api?.scrollNext()}
              prevLabel="Previous featured post"
              nextLabel="Next featured post"
            />
          </Container>
        </section>
      )}
    </section>
  );
}
