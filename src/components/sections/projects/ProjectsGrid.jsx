"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import SlashBar from "@/components/shared/icons/SlashBar";
import ProjectCard from "@/components/cards/ProjectCard";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { selectProjects } from "@/lib/api/projects";

export default function ProjectsGrid({ title, description, projects, filters, onClearFilters }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pageSize = isDesktop ? 6 : 4;

  // A new search starts again from the first page.
  const [page, setPage] = useState(1);
  const [searched, setSearched] = useState(filters);
  if (searched !== filters) {
    setSearched(filters);
    setPage(1);
  }

  const { items, total } = selectProjects(projects, { ...filters, page, pageSize });

  const gridRef = useRef(null);
  const focusIndexRef = useRef(null);

  // After "See More", move keyboard focus to the first new project.
  useEffect(() => {
    if (focusIndexRef.current === null) return;
    const target = gridRef.current?.querySelectorAll("h3")[focusIndexRef.current];
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus();
    }
    focusIndexRef.current = null;
  }, [page]);

  function handleSeeMore() {
    focusIndexRef.current = items.length;
    setPage(page + 1);
  }

  const hasMore = items.length < total;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="projects-heading"
          headingAs="h1"
          icon={<SlashBar />}
          title={title}
          description={description}
          descriptionClassName="mt-5 w-full text-sm leading-relaxed text-ink lg:max-w-[560px] lg:text-base"
        />

        <p aria-live="polite" className="sr-only">
          {total} project{total === 1 ? "" : "s"} found
        </p>

        {items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-ink">No projects match your search.</p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 text-sm text-white underline underline-offset-4 hover:text-brand"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul ref={gridRef} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {items.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        )}

        {hasMore && (
          <div className="mt-8 flex justify-center lg:mt-6">
            <Button variant="dark" className="h-10 px-4 text-sm" onClick={handleSeeMore}>
              See More
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
