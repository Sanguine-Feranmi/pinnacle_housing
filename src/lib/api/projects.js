import { projects } from "@/data/projects";

// Currently reads from data/projects.js and wraps the result in a Promise
// (with a short simulated network delay) so it can later be swapped for
// fetch('/api/projects?...') without changing any component.

function delay(value, ms = 300) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function getProjects({ q = "", location = "", type = "", cost = "", page = 1, pageSize = 6 } = {}) {
  const query = q.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const matchesQuery =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.location.toLowerCase().includes(query);

    const matchesLocation = !location || project.locationValue === location;
    const matchesType = !type || project.type === type;
    const matchesCost = !cost || project.costRange === cost;

    return matchesQuery && matchesLocation && matchesType && matchesCost;
  });

  const items = filtered.slice(0, page * pageSize);

  return delay({ items, total: filtered.length });
}

export function getProjectBySlug(slug) {
  return delay(projects.find((project) => project.slug === slug) ?? null);
}

export function getRelatedProjects(slug, limit = 3) {
  const current = projects.find((project) => project.slug === slug);
  const others = projects.filter((project) => project.slug !== slug);

  const sameType = others.filter((project) => current && project.type === current.type);
  const rest = others.filter((project) => !sameType.includes(project));

  return delay([...sameType, ...rest].slice(0, limit));
}
