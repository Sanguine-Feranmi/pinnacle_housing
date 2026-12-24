"use client";

import Container from "@/components/shared/Container";
import ShareBar from "@/components/detail/ShareBar";
import ReadProgress from "@/components/detail/ReadProgress";
import SidebarCta from "@/components/detail/SidebarCta";

// Shared grid for Project Details and Blog Details: article column + sticky
// sidebar. `sidebarTop` is the page-specific block that sits above the
// common Share/ReadProgress/Cta stack (AmenitiesCard for projects,
// TableOfContents for blog posts). `showCta` controls the desktop-only
// "Have a project in your mind?" block.
export default function DetailLayout({
  article,
  sidebarTop,
  showCta = true,
  asideLabel = "Article tools",
  articleRef,
  minutes,
  shareTitle,
  shareIntro,
  shareUrl,
}) {
  const sidebar = (
    <aside aria-label={asideLabel}>
      {sidebarTop}

      {/* Mobile: share bar only. Tablet: share + progress side by side.
          Desktop: stacked, plus the CTA. Pure CSS so the server-rendered
          layout is already right and nothing jumps on hydration. */}
      <div className="mt-6 md:mt-8 md:grid md:grid-cols-2 md:items-center md:gap-8 lg:block">
        <ShareBar title={shareTitle} intro={shareIntro} url={shareUrl} />
        <ReadProgress className="hidden md:block lg:mt-10" articleRef={articleRef} minutes={minutes} />
      </div>
      {showCta && <SidebarCta className="hidden lg:block" />}
    </aside>
  );

  return (
    <section className="mt-20 bg-black md:mt-24 lg:mt-24">
      <Container className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Sticky goes on the grid item itself: it can then travel the full
            height of the grid area (i.e. the article) and stops at its end. */}
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:col-start-9 lg:row-start-1">{sidebar}</div>
        <div className="mt-14 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-0">{article}</div>
      </Container>
    </section>
  );
}
