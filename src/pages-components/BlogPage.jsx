"use client";

import CtaBanner from "@/components/sections/CtaBanner";
import BlogHero from "@/components/sections/blog/BlogHero";
import BlogListing from "@/components/sections/blog/BlogListing";

export default function BlogPage({ content, posts }) {
  return (
    <>
      <BlogHero
        title={content.title}
        description={content.description}
        featuredPosts={posts.filter((post) => post.featured)}
      />
      <BlogListing title={content.listingTitle} posts={posts} />
      <CtaBanner />
    </>
  );
}
