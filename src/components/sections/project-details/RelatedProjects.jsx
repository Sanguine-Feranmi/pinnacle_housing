"use client";

import { useEffect, useState } from "react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import BackLink from "@/components/detail/BackLink";
import SlashBar from "@/components/shared/icons/SlashBar";
import ProjectCard from "@/components/cards/ProjectCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getRelatedProjects } from "@/lib/api/projects";

export default function RelatedProjects({ slug }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    let active = true;
    getRelatedProjects(slug, 3).then((items) => {
      if (active) setProjects(items);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  const visibleProjects = isDesktop ? projects : projects.slice(0, 2);

  return (
    <section className="mt-24 bg-black pb-20 lg:mt-36 lg:pb-32">
      <Container>
        <div className="border-t border-[#2A2A2A]" />
      </Container>

      <Container className="pt-16 lg:pt-20">
        {!isDesktop && (
          <div className="mb-8">
            <BackLink />
          </div>
        )}

        <SectionHeader
          icon={<SlashBar />}
          title="You may also like"
          description="You may also want to check the following projects we worked on."
          descriptionClassName="mt-4 max-w-[540px] text-sm leading-relaxed text-ink lg:text-base"
          action={isDesktop ? <BackLink /> : undefined}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={{ ...project, href: `/projects/${project.slug}` }} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
