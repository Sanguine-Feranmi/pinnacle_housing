import { posts } from "@/data/blog";

// Currently reads from data/blog.js and wraps the result in a Promise (with a
// short simulated network delay) so the components can later be pointed at
// fetch('/api/posts?...') without change.

function delay(value, ms = 400) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function getFeaturedPosts() {
  const items = posts.filter((p) => p.featured);
  return delay(items, 0);
}

export function getPosts({ category = "all", page = 1, pageSize = 6 } = {}) {
  const filtered =
    category === "all" ? posts : posts.filter((p) => p.filterTags.includes(category));

  const end = page * pageSize;
  const items = filtered.slice(0, end);

  return delay({ items, total: filtered.length });
}

export function getPostBySlug(slug) {
  return delay(posts.find((p) => p.slug === slug) ?? null);
}

export function getRecentPosts(excludeSlug, limit = 2) {
  const items = posts
    .filter((p) => p.slug !== excludeSlug)
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);

  return delay(items);
}
