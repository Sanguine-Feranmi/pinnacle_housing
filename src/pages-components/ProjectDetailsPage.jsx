"use client";

import { useRef } from "react";
import { Flag } from "lucide-react";
import CtaBanner from "@/components/sections/CtaBanner";
import DetailHero from "@/components/detail/DetailHero";
import DetailLayout from "@/components/detail/DetailLayout";
import ArticleBody from "@/components/detail/ArticleBody";
import AmenitiesCard from "@/components/detail/AmenitiesCard";
import RelatedProjects from "@/components/sections/project-details/RelatedProjects";
import { readingTime } from "@/lib/readingTime";
import { useCurrentUrl } from "@/hooks/useCurrentUrl";

function ProjectMeta({ project }) {
  return (
    <div className="mt-6 flex items-center gap-3 md:mt-8 lg:mt-0 lg:items-center lg:gap-6">
      <span className="inline-flex h-11 items-center rounded-md border border-[#2A2A2A] bg-[#1A1A1A] px-4 text-xs text-white md:h-12 md:px-5 md:text-sm lg:h-14 lg:px-6 lg:text-lg">
        {project.category}
      </span>
      <address className="not-italic">
        <span className="flex items-center gap-2 text-xs text-white md:text-sm lg:text-lg">
          <Flag size={18} className="text-[#BFBFBF]" aria-hidden="true" />
          {project.address}
        </span>
      </address>
    </div>
  );
}

// `project` is already resolved server-side (app/projects/[slug]/page.tsx
// calls getProjectBySlug + notFound() before rendering this component), so
// there's no client fetch or loading skeleton here anymore.
export default function ProjectDetailsPage({ project }) {
  const shareUrl = useCurrentUrl();
  const articleRef = useRef(null);

  const minutes = readingTime(
    project.sections.flatMap((section) => [...section.paragraphs, ...(section.list?.items ?? [])])
  );

  return (
    <>
      <DetailHero
        backLinkHref="/projects"
        backLinkLabel="Back to all Projects"
        title={project.title}
        intro={project.intro}
        meta={<ProjectMeta project={project} />}
        heroImage={project.heroImage}
        heroImageAlt={project.heroImageAlt}
      />

      <DetailLayout
        asideLabel="Project information"
        showCta
        articleRef={articleRef}
        minutes={minutes}
        shareTitle={project.title}
        shareIntro={project.intro}
        shareUrl={shareUrl}
        sidebarTop={<AmenitiesCard amenities={project.amenities} />}
        article={<ArticleBody sections={project.sections} articleRef={articleRef} />}
      />

      <RelatedProjects slug={project.slug} />
      <CtaBanner />
    </>
  );
}
