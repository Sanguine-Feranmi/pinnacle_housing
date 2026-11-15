"use client";

import { useRef } from "react";
import CtaBanner from "@/components/sections/CtaBanner";
import DetailHero from "@/components/detail/DetailHero";
import DetailLayout from "@/components/detail/DetailLayout";
import ArticleBody from "@/components/detail/ArticleBody";
import TableOfContents from "@/components/detail/TableOfContents";
import PostMeta from "@/components/sections/blog-details/PostMeta";
import RecentArticles from "@/components/sections/blog-details/RecentArticles";
import { readingTime } from "@/lib/readingTime";
import { useCurrentUrl } from "@/hooks/useCurrentUrl";

const TITLE_CLASS =
  "mt-10 font-display text-[28px] leading-tight font-bold text-white break-words md:max-w-[720px] md:text-5xl lg:mt-14 lg:max-w-[720px] lg:text-[64px]";
const HERO_IMAGE_ASPECT = "aspect-[5/6] md:aspect-[1.15/1] lg:aspect-[2.2/1]";

// `post` is already resolved server-side (app/news/[slug]/page.tsx calls
// getPostBySlug + notFound() before rendering this component), so there's
// no client fetch or loading skeleton here anymore.
export default function BlogDetailsPage({ post }) {
  const shareUrl = useCurrentUrl();
  const articleRef = useRef(null);

  const tocSections = post.sections
    .filter((section) => section.heading)
    .map((section) => ({ id: section.id, heading: section.heading }));

  const minutes = readingTime(
    post.sections.flatMap((section) => [...section.paragraphs, ...(section.list?.items ?? [])])
  );

  return (
    <>
      <DetailHero
        backLinkHref="/news"
        backLinkLabel="Back to all News"
        title={post.title}
        titleClassName={TITLE_CLASS}
        intro={post.intro}
        meta={<PostMeta category={post.category} date={post.date} author={post.author} />}
        heroImage={post.heroImage}
        heroImageAlt={post.heroImageAlt}
        imageAspectClassName={HERO_IMAGE_ASPECT}
      />

      <DetailLayout
        asideLabel="Article tools"
        showCta
        articleRef={articleRef}
        minutes={minutes}
        shareTitle={post.title}
        shareIntro={post.intro}
        shareUrl={shareUrl}
        sidebarTop={<TableOfContents sections={tocSections} />}
        article={<ArticleBody sections={post.sections} articleRef={articleRef} />}
      />

      <RecentArticles slug={post.slug} />
      <CtaBanner />
    </>
  );
}
