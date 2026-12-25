import type { Metadata } from "next";
import BlogPage from "@/pages-components/BlogPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "News | Pinnacle",
  description:
    "Insights, tips and trends in the construction and real estate industries from the Pinnacle team.",
};

export default async function Page() {
  const [page, posts] = await Promise.all([getContent("blogPage"), getContent("posts")]);

  // The lists don't show article text, so it isn't sent to the browser.
  return <BlogPage content={page} posts={posts.map(({ sections: _, ...post }) => post)} />;
}
