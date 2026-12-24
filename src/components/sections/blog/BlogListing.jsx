"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/shared/Container";
import CategoryFilter from "@/components/shared/CategoryFilter";
import NewsCard from "@/components/cards/NewsCard";
import FourPetalFlower from "@/components/shared/icons/FourPetalFlower";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { categories } from "@/data/blog";
import { selectPosts } from "@/lib/api/blog";

export default function BlogListing({ title, posts }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const pageSize = isDesktop ? 6 : 4;

  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const { items, total } = selectPosts(posts, { category, page, pageSize });

  const gridRef = useRef(null);
  const focusIndexRef = useRef(null);

  // After "Load More", move keyboard focus to the first new post.
  useEffect(() => {
    if (focusIndexRef.current === null) return;
    gridRef.current?.querySelectorAll("h3 a")[focusIndexRef.current]?.focus();
    focusIndexRef.current = null;
  }, [page]);

  function handleCategoryChange(value) {
    setCategory(value);
    setPage(1);
  }

  function handleLoadMore() {
    focusIndexRef.current = items.length;
    setPage(page + 1);
  }

  const hasMore = items.length < total;

  return (
    <section aria-labelledby="latest-news-heading" className="bg-black py-16 md:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <FourPetalFlower />
            <h2 id="latest-news-heading" className="font-display text-2xl font-bold text-white md:text-4xl lg:text-5xl">
              {title}
            </h2>
          </div>
          <CategoryFilter categories={categories} value={category} onChange={handleCategoryChange} />
        </div>

        {items.length === 0 ? (
          <p className="py-16 text-center text-sm text-ink">No posts in this category yet.</p>
        ) : (
          <div
            key={category}
            ref={gridRef}
            className="mt-10 grid grid-cols-1 gap-4 animate-in fade-in duration-150 md:grid-cols-2 lg:mt-12 lg:grid-cols-3"
          >
            {items.map((post) => (
              <NewsCard
                key={post.id}
                item={post}
                imageAspectClassName="aspect-[4/3] md:aspect-[5/4] lg:aspect-[5/4]"
                badgeMarginClassName="mt-6 lg:mt-8"
                titleClassName="mt-3 font-display text-lg leading-snug text-white line-clamp-2 lg:line-clamp-none lg:text-xl"
                readMoreLabel="Read more..."
              />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="mt-10 flex justify-center lg:mt-12">
            <Button variant="dark" className="h-11 px-6" onClick={handleLoadMore}>
              Load More
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
