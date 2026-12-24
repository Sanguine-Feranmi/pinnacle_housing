"use client";

import { useEffect, useState } from "react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import SliderControls from "@/components/shared/SliderControls";
import HourglassIcon from "@/components/shared/icons/HourglassIcon";
import TeamMemberCard from "@/components/cards/TeamMemberCard";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import LastWordBreak from "@/components/shared/LastWordBreak";

const OPTIONS = {
  slidesToScroll: 1,
  breakpoints: {
    "(min-width: 1024px)": { slidesToScroll: 3 },
  },
};

export default function Team({ heading, members }) {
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
    <section id="team" aria-labelledby="team-heading" className="scroll-mt-20 bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="team-heading"
          align="center-lg"
          icon={<HourglassIcon />}
          title={<LastWordBreak text={heading.title} />}
          description={heading.description}
        />

        <Carousel setApi={setApi} opts={OPTIONS} className="mt-12">
          <CarouselContent>
            {members.map((member) => (
              <CarouselItem key={member.id} className="basis-full md:basis-[58%] lg:basis-1/3">
                <TeamMemberCard member={member} />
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
          prevLabel="Previous team members"
          nextLabel="Next team members"
        />
      </Container>
    </section>
  );
}
