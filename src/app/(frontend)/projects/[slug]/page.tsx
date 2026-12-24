import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import ProjectDetailsPage from "@/pages-components/ProjectDetailsPage";
import { getContent, getDraft } from "@/lib/content";
import { selectRelatedProjects } from "@/lib/api/projects";

export async function generateStaticParams() {
  const projects = await getContent("projects");
  // Next.js needs at least one page to build; with nothing published, this
  // one simply answers "not found".
  return projects.length ? projects.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

// Reading `params` counts as dynamic under `cacheComponents`. The content is
// cached, so there is nothing slow to stream behind a fallback: block instead.
export const instant = false;

async function load(slug: string) {
  const { isEnabled } = await draftMode();
  const draft = isEnabled ? await getDraft("projects", slug) : null;
  return draft ?? (await getContent("projects")).find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = await load((await params).slug);
  if (!project) return { title: "Project Not Found | Pinnacle" };

  const title = project.seo?.title ?? `${project.title} | Pinnacle Projects`;
  const description = project.seo?.description ?? project.intro;
  const images = project.seo?.image ? [project.seo.image] : undefined;
  return { title, description, openGraph: { title, description, images } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await load(slug);
  if (!project) notFound();

  return <ProjectDetailsPage project={project} related={selectRelatedProjects(await getContent("projects"), slug, 3)} />;
}
