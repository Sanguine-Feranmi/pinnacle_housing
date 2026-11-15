"use client";

import { useEffect, useState } from "react";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import BackLink from "@/components/detail/BackLink";
import FourPetalFlower from "@/components/shared/icons/FourPetalFlower";
import NewsCard from "@/components/cards/NewsCard";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { getRecentPosts } from "@/lib/api/blog";

export default function RecentArticles({ slug }) {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let active = true;
    getRecentPosts(slug, 2).then((items) => {
      if (active) setPosts(items);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <section className="mt-20 bg-black pb-20 lg:mt-24 lg:pb-24">
      <Container>
        <div className="border-t border-[#2A2A2A]" />
      </Container>

      <Container className="pt-16 lg:pt-20">
        {!isDesktop && (
          <div className="mb-8">
            <BackLink href="/news" label="Back to all News" />
          </div>
        )}

        <SectionHeader
          icon={<FourPetalFlower />}
          title="Recent Articles"
          action={isDesktop ? <BackLink href="/news" label="Back to all News" /> : undefined}
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {posts.map((post) => (
            <li key={post.id}>
              <NewsCard
                item={post}
                imageAspectClassName="aspect-[1/1] md:aspect-[1.6/1] lg:aspect-[2/1]"
                titleClassName="mt-3 font-display text-lg text-white md:line-clamp-2 lg:line-clamp-none"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
