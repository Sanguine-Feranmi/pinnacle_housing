import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectsPage from "@/pages-components/ProjectsPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Exceptional Projects | Pinnacle",
  description: "Explore Pinnacle's portfolio of residential, commercial and mixed-use developments.",
};

export default async function Page() {
  const [page, projects, filterOptions] = await Promise.all([
    getContent("projectsPage"),
    getContent("projects"),
    getContent("projectFilters"),
  ]);

  return (
    <Suspense>
      <ProjectsPage
        content={page}
        // The list doesn't show article text, so it isn't sent to the browser.
        projects={projects.map(({ sections: _, ...project }) => project)}
        filterOptions={filterOptions}
      />
    </Suspense>
  );
}
