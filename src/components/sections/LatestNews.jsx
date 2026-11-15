"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import SliderControls from "@/components/shared/SliderControls";
import FourPetalFlower from "@/components/shared/icons/FourPetalFlower";
import NewsCard from "@/components/cards/NewsCard";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { buttonClassName } from "@/components/ui/button";
import { posts } from "@/data/blog";

// Reuses the real Blog posts catalog (data/blog.js) instead of a separate,
// disconnected placeholder list, so "Read more..." always lands on a real
// /news/{slug} page.
const defaultNews = posts.slice(0, 6);

const OPTIONS = {
  slidesToScroll: 1,
  breakpoints: {
    "(min-width: 1024px)": { slidesToScroll: 2 },
  },
};

export default function LatestNews({ news = defaultNews }) {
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
    <section id="news" aria-labelledby="news-heading" className="scroll-mt-20 bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="news-heading"
          icon={<FourPetalFlower />}
          title="Latest News"
          description="We've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life."
          action={
            <Link href="/news" className={buttonClassName({ variant: "dark" })}>
              View all blog post
            </Link>
          }
        />

        <Carousel setApi={setApi} opts={OPTIONS} className="mt-12">
          <CarouselContent>
            {news.map((item) => (
              <CarouselItem key={item.id} className="basis-full md:basis-[88%] lg:basis-1/2">
                <NewsCard item={item} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <SliderControls
          className="mt-8"
          current={selected + 1}
          total={total}
          canPrev={selected > 0}
          canNext={selected < total - 1}
          onPrev={() => api?.scrollPrev()}
          onNext={() => api?.scrollNext()}
          prevLabel="Previous news"
          nextLabel="Next news"
        />
      </Container>
    </section>
  );
}
