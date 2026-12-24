"use client";

import CtaBanner from "@/components/sections/CtaBanner";
import ProjectsMapHero from "@/components/sections/projects/ProjectsMapHero";
import ProjectsGrid from "@/components/sections/projects/ProjectsGrid";
import { useProjectFilters } from "@/hooks/useProjectFilters";

export default function ProjectsPage({ content, projects, filterOptions }) {
  const { filters, setFilters } = useProjectFilters();

  function handleSearch(values) {
    setFilters(values);
    document.getElementById("projects")?.scrollIntoView();
  }

  function handleClearFilters() {
    setFilters({ q: "", location: "", type: "", cost: "" });
  }

  return (
    <>
      <ProjectsMapHero
        mapImage={content.mapImage}
        projects={projects}
        filterOptions={filterOptions}
        initialValues={filters}
        onSearch={handleSearch}
      />
      <ProjectsGrid
        title={content.title}
        description={content.description}
        projects={projects}
        filters={filters}
        onClearFilters={handleClearFilters}
      />
      <CtaBanner />
    </>
  );
}
