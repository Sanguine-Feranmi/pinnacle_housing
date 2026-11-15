import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetailsPage from "@/pages-components/BlogDetailsPage";
import { posts } from "@/data/blog";
import { getPostBySlug } from "@/lib/api/blog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

// All slugs are enumerated above, but this project's `cacheComponents`
// experimental flag still treats any `params`/data access inside the page
// as dynamic unless caching is set up for it. Since there's no real network
// dependency here (data/blog.js), a blocking render is the simplest fix.
export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found | Pinnacle" };
  }

  return {
    title: `${post.title} | Pinnacle News`,
    description: post.intro,
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogDetailsPage post={post} />;
}
