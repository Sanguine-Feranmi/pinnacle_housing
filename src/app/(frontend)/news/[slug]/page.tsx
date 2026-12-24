import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import BlogDetailsPage from "@/pages-components/BlogDetailsPage";
import { getContent, getDraft } from "@/lib/content";
import { selectRecentPosts } from "@/lib/api/blog";

export async function generateStaticParams() {
  const posts = await getContent("posts");
  // Next.js needs at least one page to build; with nothing published, this
  // one simply answers "not found".
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

// Reading `params` counts as dynamic under `cacheComponents`. The content is
// cached, so there is nothing slow to stream behind a fallback: block instead.
export const instant = false;

async function load(slug: string) {
  const { isEnabled } = await draftMode();
  const draft = isEnabled ? await getDraft("posts", slug) : null;
  return draft ?? (await getContent("posts")).find((post) => post.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return { title: "Post Not Found | Pinnacle" };

  const title = post.seo?.title ?? `${post.title} | Pinnacle News`;
  const description = post.seo?.description ?? post.intro;
  const images = post.seo?.image ? [post.seo.image] : undefined;
  return { title, description, openGraph: { title, description, images } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await load(slug);
  if (!post) notFound();

  return <BlogDetailsPage post={post} recent={selectRecentPosts(await getContent("posts"), slug, 2)} />;
}
