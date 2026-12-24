import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { publishedOrLoggedIn } from "@/payload/access/publishedOrLoggedIn";
import { GROUPS } from "@/payload/admin/groups";
import { previewUrl } from "@/payload/admin/previewUrl";
import { slugField } from "@/payload/fields/slug";
import { seoField } from "@/payload/fields/seo";
import { bodyEditor } from "@/payload/fields/richText";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

const percentField = (axis: "x" | "y") => ({
  name: axis,
  type: "number" as const,
  min: 0,
  max: 100,
  label: axis === "x" ? "From left (%)" : "From top (%)",
  admin: { step: 0.1, width: "50%" },
});

const pinGroup = (name: "lg" | "md" | "base", label: string) => ({
  name,
  type: "group" as const,
  label,
  admin: { hideGutter: true },
  fields: [{ type: "row" as const, fields: [percentField("x"), percentField("y")] }],
});

const IMAGES_NEEDED: Record<string, number> = { single: 1, "pair-wide": 2, "pair-equal": 2 };

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: "Project", plural: "Projects" },
  orderable: true,
  admin: {
    group: GROUPS.content,
    useAsTitle: "title",
    defaultColumns: ["title", "type", "location", "featuredOnHome", "_status", "updatedAt"],
    listSearchableFields: ["title", "shortDescription", "address"],
    description: "The properties on the Projects page. Drag rows to set the order visitors see.",
    preview: (doc) => previewUrl("projects", doc),
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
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
    {
      type: "tabs",
      tabs: [
        {
          label: "Details",
          fields: [
            { name: "title", type: "text", required: true, label: "Project name" },
            {
              name: "shortDescription",
              type: "textarea",
              required: true,
              maxLength: 200,
              label: "Card text",
              admin: { description: "Shown on project cards. Up to 200 characters; about two lines are visible." },
            },
            {
              name: "intro",
              type: "textarea",
              required: true,
              label: "Page introduction",
              admin: { description: "Shown under the title on the project's own page." },
            },
            {
              type: "row",
              fields: [
                {
                  name: "type",
                  type: "select",
                  required: true,
                  label: "Type (for the filter)",
                  admin: { width: "50%" },
                  options: [
                    { label: "Residential", value: "residential" },
                    { label: "Commercial", value: "commercial" },
                    { label: "Mixed-use", value: "mixed-use" },
                  ],
                },
                {
                  name: "category",
                  type: "text",
                  required: true,
                  label: "Category label",
                  admin: { width: "50%", placeholder: "Residential Development" },
                },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "location", type: "relationship", relationTo: "locations", required: true, admin: { width: "50%" } },
                {
                  name: "costRange",
                  type: "relationship",
                  relationTo: "costRanges",
                  required: true,
                  label: "Cost range",
                  admin: { width: "50%" },
                },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "address", type: "text", label: "Street address", admin: { width: "50%" } },
                {
                  name: "tag",
                  type: "text",
                  label: "Highlight",
                  admin: { width: "50%", placeholder: "Movie theater", description: "The small badge on the card." },
                },
              ],
            },
            {
              name: "amenities",
              type: "array",
              labels: { singular: "Amenity", plural: "Amenities" },
              admin: { components: { RowLabel: "/payload/admin/RowLabel#RowLabel" } },
              fields: [{ name: "label", type: "text", required: true }],
            },
          ],
        },
        {
          label: "Images",
          fields: [
            {
              name: "cardImage",
              type: "upload",
              relationTo: "media",
              required: true,
              label: "Card image",
              admin: { description: "4:3 shape. At least 800 px wide." },
            },
            {
              name: "heroImage",
              type: "upload",
              relationTo: "media",
              label: "Main page image",
              admin: {
                description: "The large picture at the top of the project page. At least 1600 px wide. Empty = card image.",
              },
            },
          ],
        },
        {
          label: "Page content",
          fields: [
            {
              name: "sections",
              type: "array",
              labels: { singular: "Section", plural: "Sections" },
              admin: {
                initCollapsed: true,
                description: "The article on the project page. Drag sections to reorder them.",
                components: { RowLabel: "/payload/admin/RowLabel#RowLabel" },
              },
              fields: [
                { name: "heading", type: "text", required: true },
                { name: "body", type: "richText", editor: bodyEditor, required: true, label: "Text" },
                {
                  name: "images",
                  type: "group",
                  label: "Pictures under the text",
                  fields: [
                    {
                      name: "layout",
                      type: "select",
                      defaultValue: "none",
                      options: [
                        { label: "No pictures", value: "none" },
                        { label: "One wide picture", value: "single" },
                        { label: "Two: large and small", value: "pair-wide" },
                        { label: "Two: equal size", value: "pair-equal" },
                      ],
                    },
                    {
                      name: "items",
                      type: "array",
                      label: "Pictures",
                      labels: { singular: "Picture", plural: "Pictures" },
                      maxRows: 2,
                      admin: { condition: (_, sibling) => Boolean(IMAGES_NEEDED[sibling?.layout]) },
                      validate: (value: unknown, { siblingData }: { siblingData: unknown }) => {
                        const needed = IMAGES_NEEDED[(siblingData as { layout?: string })?.layout ?? ""];
                        if (!needed) return true;
                        const count = Array.isArray(value) ? value.length : Number(value ?? 0);
                        if (count === needed) return true;
                        return `This layout needs exactly ${needed} picture${needed > 1 ? "s" : ""}.`;
                      },
                      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Map pin",
          description: "Where this project's pin sits on the Projects page map.",
          fields: [
            {
              name: "mapPin",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                { name: "showOnMap", type: "checkbox", defaultValue: false, label: "Show a pin on the map" },
                {
                  name: "picker",
                  type: "ui",
                  admin: {
                    condition: (_, sibling) => Boolean(sibling?.showOnMap),
                    components: { Field: "/payload/admin/MapPinPicker#MapPinPicker" },
                  },
                },
                {
                  type: "collapsible",
                  label: "Exact numbers",
                  admin: { initCollapsed: true, condition: (_, sibling) => Boolean(sibling?.showOnMap) },
                  fields: [pinGroup("lg", "Desktop"), pinGroup("md", "Tablet"), pinGroup("base", "Phone")],
                },
              ],
            },
          ],
        },
        { label: "SEO", fields: [seoField] },
      ],
    },
    slugField("title"),
    {
      name: "featuredOnHome",
      type: "checkbox",
      defaultValue: false,
      label: "Feature on Home page",
      admin: { position: "sidebar", description: "Adds it to the Featured Projects slider." },
    },
  ],
};
