// Filtering and paging for lists of posts. The posts themselves come from the
// server (lib/content) and are passed in.

export function selectPosts(posts, { category = "all", page = 1, pageSize = 6 } = {}) {
  const filtered = category === "all" ? posts : posts.filter((post) => post.filterTags.includes(category));
  return { items: filtered.slice(0, page * pageSize), total: filtered.length };
}

export function selectRecentPosts(posts, excludeSlug, limit = 2) {
  return posts
    .filter((post) => post.slug !== excludeSlug)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
}
