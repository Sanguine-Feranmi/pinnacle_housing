"use client";

import { useEffect, useState } from "react";
import CtaBanner from "@/components/sections/CtaBanner";
import BlogHero from "@/components/sections/blog/BlogHero";
import BlogListing from "@/components/sections/blog/BlogListing";
import { getFeaturedPosts } from "@/lib/api/blog";

const HERO_DESCRIPTION =
  "At Pinnacle, we're passionate about sharing our knowledge and expertise with our audience. Our blog is dedicated to providing valuable insights, tips, and trends in the construction and real estate industries.";

export default function BlogPage() {
  const [featuredPosts, setFeaturedPosts] = useState([]);

  useEffect(() => {
    let active = true;
    getFeaturedPosts().then((items) => {
      if (active) setFeaturedPosts(items);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <BlogHero title="Get the Latest News" description={HERO_DESCRIPTION} featuredPosts={featuredPosts} />
      <BlogListing />
      <CtaBanner />
    </>
  );
}
