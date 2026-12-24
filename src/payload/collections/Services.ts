import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { publishedOrLoggedIn } from "@/payload/access/publishedOrLoggedIn";
import { GROUPS } from "@/payload/admin/groups";
import { previewUrl } from "@/payload/admin/previewUrl";
import { slugField } from "@/payload/fields/slug";
import { seoField } from "@/payload/fields/seo";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  labels: { singular: "Service", plural: "Services" },
  orderable: true,
  admin: {
    group: GROUPS.content,
    useAsTitle: "title",
    defaultColumns: ["title", "homeTabLabel", "_status", "updatedAt"],
    description:
      "Each service has its own page, a tab on the Home page and a choice in the inquiry form. Drag rows to reorder them; the first one opens from the Services menu.",
    preview: (doc) => previewUrl("services", doc),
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
    afterChange: [revalidateDocTag("services")],
    afterDelete: [revalidateDocDeleteTag("services")],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Details",
          fields: [
            { name: "title", type: "text", required: true, label: "Service name" },
            { name: "intro", type: "textarea", label: "Introduction", admin: { rows: 5 } },
            {
              type: "row",
              fields: [
                {
                  name: "homeTabLabel",
                  type: "text",
                  required: true,
                  label: "Home page tab",
                  admin: { width: "50%", placeholder: "Residential", description: "Keep it short." },
                },
                {
                  name: "ctaLabel",
                  type: "text",
                  defaultValue: "Schedule a Call",
                  label: "Button text",
                  admin: { width: "50%" },
                },
              ],
            },
          ],
        },
        {
          label: "Top of page",
          fields: [
            {
              name: "hero",
              type: "group",
              label: false,
              admin: { hideGutter: true },
              fields: [
                {
                  name: "title",
                  type: "textarea",
                  required: true,
                  label: "Headline",
                  admin: { rows: 2, description: "Press Enter to start a new line on the site." },
                },
                { name: "description", type: "textarea", required: true },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  required: true,
                  admin: { description: "At least 1600 px wide." },
                },
              ],
            },
          ],
        },
        {
          label: "What's included",
          fields: [
            {
              name: "subServices",
              type: "array",
              label: "Parts of this service",
              labels: { singular: "Part", plural: "Parts" },
              admin: {
                initCollapsed: true,
                description: "Each one is a block on the service page and a card on the Home page.",
                components: { RowLabel: "/payload/admin/RowLabel#RowLabel" },
              },
              fields: [
                { name: "title", type: "text", required: true },
                { name: "description", type: "textarea", required: true },
                { name: "image", type: "upload", relationTo: "media", required: true },
                {
                  type: "collapsible",
                  label: "Different wording or picture on the Home page card",
                  admin: { initCollapsed: true, description: "Optional. Empty fields use the ones above." },
                  fields: [
                    { name: "homeCardTitle", type: "text", label: "Card title" },
                    { name: "homeCardDescription", type: "text", label: "Card text" },
                    { name: "homeCardImage", type: "upload", relationTo: "media", label: "Card picture" },
                  ],
                },
              ],
            },
          ],
        },
        { label: "SEO", fields: [seoField] },
      ],
    },
    slugField("title"),
  ],
};
