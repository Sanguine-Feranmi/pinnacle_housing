// Searching, filtering and paging for lists of projects. The projects
// themselves come from the server (lib/content) and are passed in.

export function selectProjects(
  projects,
  { q = "", location = "", type = "", cost = "", page = 1, pageSize = 6 } = {}
) {
  const query = q.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesQuery =
      !query || [project.title, project.description, project.location].some((text) => text.toLowerCase().includes(query));

    return (
      matchesQuery &&
      (!location || project.locationValue === location) &&
      (!type || project.type === type) &&
      (!cost || project.costRange === cost)
    );
  });

  return { items: filtered.slice(0, page * pageSize), total: filtered.length };
}

// Same type first, then everything else.
export function selectRelatedProjects(projects, slug, limit = 3) {
  const current = projects.find((project) => project.slug === slug);
  const others = projects.filter((project) => project.slug !== slug);
  const sameType = others.filter((project) => project.type === current?.type);
  const rest = others.filter((project) => project.type !== current?.type);
  return [...sameType, ...rest].slice(0, limit);
}
