import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { publishedOrLoggedIn } from "@/payload/access/publishedOrLoggedIn";
import { slugField } from "@/payload/fields/slug";
import { seoField } from "@/payload/fields/seo";
import { bodyEditor } from "@/payload/fields/richText";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

const percentField = (name: string) => ({
  name,
  type: "number" as const,
  min: 0,
  max: 100,
  admin: { step: 0.1, description: `${name.toUpperCase()} as a percent of the map image.` },
});

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "location", "_status", "updatedAt"],
    listSearchableFields: ["title"],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: publishedOrLoggedIn,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("projects")],
    afterDelete: [revalidateDocDeleteTag("projects")],
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    { name: "shortDescription", type: "textarea", required: true, maxLength: 200 },
    { name: "intro", type: "textarea", required: true },
    { name: "category", type: "text", required: true },
    {
      name: "type",
      type: "select",
      required: true,
      options: [
        { label: "Residential", value: "residential" },
        { label: "Commercial", value: "commercial" },
        { label: "Mixed-use", value: "mixed-use" },
      ],
    },
    { name: "location", type: "relationship", relationTo: "locations", required: true },
    { name: "costRange", type: "relationship", relationTo: "costRanges", required: true },
    { name: "address", type: "text" },
    { name: "tag", type: "text" },
    { name: "cardImage", type: "upload", relationTo: "media", required: true },
    { name: "heroImage", type: "upload", relationTo: "media", required: true },
    {
      name: "amenities",
      type: "array",
      fields: [{ name: "label", type: "text", required: true }],
    },
    {
      name: "sections",
      type: "array",
      fields: [
        { name: "heading", type: "text", required: true },
        { name: "body", type: "richText", editor: bodyEditor, required: true },
        {
          name: "images",
          type: "group",
          fields: [
            {
              name: "layout",
              type: "select",
              defaultValue: "none",
              options: ["none", "single", "pair-wide", "pair-equal"],
            },
            {
              name: "items",
              type: "array",
              maxRows: 2,
              fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
            },
          ],
        },
      ],
    },
    { name: "featuredOnHome", type: "checkbox", defaultValue: false },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
    {
      name: "mapPin",
      type: "group",
      fields: [
        { name: "showOnMap", type: "checkbox", defaultValue: false },
        { name: "lg", type: "group", fields: [percentField("x"), percentField("y")] },
        { name: "md", type: "group", fields: [percentField("x"), percentField("y")] },
        {
          name: "base",
          type: "group",
          admin: { description: "Optional — hidden on mobile when left empty." },
          fields: [
            { ...percentField("x"), required: false },
            { ...percentField("y"), required: false },
          ],
        },
      ],
    },
    seoField,
  ],
};
