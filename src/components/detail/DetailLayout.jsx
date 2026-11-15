"use client";

import Container from "@/components/shared/Container";
import ShareBar from "@/components/detail/ShareBar";
import ReadProgress from "@/components/detail/ReadProgress";
import SidebarCta from "@/components/detail/SidebarCta";
import { useMediaQuery } from "@/hooks/useMediaQuery";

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
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const isTabletUp = useMediaQuery("(min-width: 768px)");

  const sidebar = (
    <aside aria-label={asideLabel} className="lg:sticky lg:top-28">
      {sidebarTop}

      {isDesktop ? (
        <>
          <ShareBar className="mt-8" title={shareTitle} intro={shareIntro} url={shareUrl} />
          <ReadProgress className="mt-10" articleRef={articleRef} minutes={minutes} />
          {showCta && <SidebarCta />}
        </>
      ) : isTabletUp ? (
        <div className="mt-8 grid grid-cols-2 items-center gap-8">
          <ShareBar title={shareTitle} intro={shareIntro} url={shareUrl} />
          <ReadProgress articleRef={articleRef} minutes={minutes} />
        </div>
      ) : (
        <ShareBar className="mt-6" title={shareTitle} intro={shareIntro} url={shareUrl} />
      )}
    </aside>
  );

  return (
    <section className="mt-20 bg-black md:mt-24 lg:mt-24">
      <Container className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
        <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1">{sidebar}</div>
        <div className="mt-14 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mt-0">{article}</div>
      </Container>
    </section>
  );
}
