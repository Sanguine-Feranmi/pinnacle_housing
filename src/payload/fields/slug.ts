import type { Field } from "payload";

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Auto-generates a lowercase-kebab slug from `sourceField` (default "title")
// on create, kept editable afterwards, validated against the kebab pattern.
export function slugField(sourceField = "title"): Field {
  return {
    name: "slug",
    type: "text",
    unique: true,
    index: true,
    required: true,
    validate: (value: unknown) => {
      if (typeof value !== "string" || !value) return "Slug is required";
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) {
        return "Slug must be lowercase, kebab-case (letters, numbers and single hyphens only)";
      }
      return true;
    },
    admin: {
      position: "sidebar",
    },
    hooks: {
      beforeValidate: [
        ({ value, data, originalDoc }) => {
          if (value) return toSlug(value);

          const source = (data?.[sourceField] ?? originalDoc?.[sourceField]) as string | undefined;
          if (source) return toSlug(source);

          return value;
        },
      ],
    },
  };
}
