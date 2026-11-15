"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import SlashBar from "@/components/shared/icons/SlashBar";
import ProjectCard from "@/components/cards/ProjectCard";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getProjects } from "@/lib/api/projects";

export default function ProjectsGrid({ filters, onClearFilters }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pageSize = isDesktop ? 6 : 4;

  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const gridRef = useRef(null);
  const prevCountRef = useRef(0);
  const focusPendingRef = useRef(false);

  useEffect(() => {
    let active = true;
    getProjects({ ...filters, page: 1, pageSize }).then(({ items: newItems, total: newTotal }) => {
      if (!active) return;
      setItems(newItems);
      setTotal(newTotal);
      setPage(1);
      setInitialLoading(false);
      setAnnouncement(`${newTotal} project${newTotal === 1 ? "" : "s"} found`);
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.q, filters.location, filters.type, filters.cost, pageSize]);

  useEffect(() => {
    if (!focusPendingRef.current || !gridRef.current) return;
    const headings = gridRef.current.querySelectorAll("h3");
    const target = headings[prevCountRef.current];
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus();
    }
    focusPendingRef.current = false;
  }, [items]);

  async function handleSeeMore() {
    prevCountRef.current = items.length;
    setLoadingMore(true);
    const nextPage = page + 1;
    const { items: newItems, total: newTotal } = await getProjects({ ...filters, page: nextPage, pageSize });
    setItems(newItems);
    setTotal(newTotal);
    setPage(nextPage);
    setLoadingMore(false);
    focusPendingRef.current = true;
  }

  function handleClearFilters() {
    setInitialLoading(true);
    onClearFilters();
  }

  const hasMore = items.length < total;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <SectionHeader
          id="projects-heading"
          headingAs="h1"
          icon={<SlashBar />}
          title="Our Exceptional Projects"
          description="Explore our portfolio to see the breadth and quality of our work, and get inspired to start your own dream project."
          descriptionClassName="mt-5 w-full text-sm leading-relaxed text-ink lg:max-w-[560px] lg:text-base"
        />

        <p aria-live="polite" className="sr-only">
          {announcement}
        </p>

        {!initialLoading && items.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-ink">No projects match your search.</p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-4 text-sm text-white underline underline-offset-4 hover:text-brand"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul ref={gridRef} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {items.map((project) => (
              <li key={project.id}>
                <ProjectCard project={{ ...project, href: `/projects/${project.slug}` }} />
              </li>
            ))}
          </ul>
        )}

        {hasMore && (
          <div className="mt-8 flex justify-center lg:mt-6">
            <Button variant="dark" className="h-10 px-4 text-sm" onClick={handleSeeMore} disabled={loadingMore}>
              {loadingMore ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Loading...
                </>
              ) : (
                "See More"
              )}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
