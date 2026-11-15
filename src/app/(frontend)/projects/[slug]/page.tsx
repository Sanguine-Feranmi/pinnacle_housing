import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailsPage from "@/pages-components/ProjectDetailsPage";
import { projects } from "@/data/projects";
import { getProjectBySlug } from "@/lib/api/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// All slugs are enumerated above, but this project's `cacheComponents`
// experimental flag still treats any `params`/data access inside the page
// as dynamic unless caching is set up for it. Since there's no real network
// dependency here (data/projects.js), a blocking render is the simplest fix.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found | Pinnacle" };
  }

  return {
    title: `${project.title} | Pinnacle Projects`,
    description: project.intro,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailsPage project={project} />;
}
