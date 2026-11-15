"use client";

import CtaBanner from "@/components/sections/CtaBanner";
import ProjectsMapHero from "@/components/sections/projects/ProjectsMapHero";
import ProjectsGrid from "@/components/sections/projects/ProjectsGrid";
import { useProjectFilters } from "@/hooks/useProjectFilters";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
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
      <ProjectsMapHero projects={projects} initialValues={filters} onSearch={handleSearch} />
      <ProjectsGrid filters={filters} onClearFilters={handleClearFilters} />
      <CtaBanner />
    </>
  );
}
