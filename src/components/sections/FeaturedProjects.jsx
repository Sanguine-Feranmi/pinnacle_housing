"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import SliderControls from "@/components/shared/SliderControls";
import SlashBar from "@/components/shared/icons/SlashBar";
import ProjectCard from "@/components/cards/ProjectCard";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { projects as defaultProjects } from "@/data/homepage";

const OPTIONS = {
  slidesToScroll: 1,
  breakpoints: {
    "(min-width: 1024px)": { slidesToScroll: 3 },
  },
};

export default function FeaturedProjects({ projects = defaultProjects }) {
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
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-20 bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="projects-heading"
          icon={<SlashBar />}
          title="Featured Projects"
          description="we've built a reputation for delivering exceptional results and exceeding our clients' expectations. From luxurious residential homes to state-of-the-art commercial properties, our team of experts is dedicated to bringing your vision to life."
          action={
            <Link href="/projects" className={buttonClassName({ variant: "dark" })}>
              View all Projects
            </Link>
          }
        />

        <Carousel setApi={setApi} opts={OPTIONS} className="mt-12">
          <CarouselContent>
            {projects.map((project) => (
              <CarouselItem key={project.id} className="basis-full md:basis-[60%] lg:basis-1/3">
                <ProjectCard project={project} />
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
          prevLabel="Previous projects"
          nextLabel="Next projects"
        />
      </Container>
    </section>
  );
}
