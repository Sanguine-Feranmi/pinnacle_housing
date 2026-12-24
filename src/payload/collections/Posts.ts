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
import { computeReadingTime } from "@/payload/hooks/readingTime";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog post", plural: "Blog posts" },
  defaultSort: "-publishedAt",
  admin: {
    group: GROUPS.content,
    useAsTitle: "title",
    defaultColumns: ["title", "category", "featured", "publishedAt", "_status"],
    listSearchableFields: ["title", "excerpt"],
    description: "Articles on the News page, newest first.",
    preview: (doc) => previewUrl("posts", doc),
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
    beforeChange: [computeReadingTime],
    afterChange: [revalidateDocTag("posts")],
    afterDelete: [revalidateDocDeleteTag("posts")],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Details",
          fields: [
            { name: "title", type: "text", required: true },
            {
              name: "excerpt",
              type: "textarea",
              required: true,
              maxLength: 300,
              label: "Short summary",
              admin: { description: "Shown on featured cards. Up to 300 characters." },
            },
            {
              name: "intro",
              type: "textarea",
              required: true,
              label: "Page introduction",
              admin: { description: "Shown under the title on the article page." },
            },
            {
              type: "row",
              fields: [
                {
                  name: "category",
                  type: "relationship",
                  relationTo: "postCategories",
                  required: true,
                  admin: { width: "50%" },
                },
                { name: "author", type: "relationship", relationTo: "authors", admin: { width: "50%" } },
              ],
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
              admin: { description: "Shown in the article lists. At least 800 px wide." },
            },
            {
              name: "heroImage",
              type: "upload",
              relationTo: "media",
              label: "Main article image",
              admin: {
                description: "The large picture at the top of the article. At least 1600 px wide. Empty = card image.",
              },
            },
          ],
        },
        {
          label: "Article",
          fields: [
            {
              name: "sections",
              type: "array",
              labels: { singular: "Section", plural: "Sections" },
              admin: {
                initCollapsed: true,
                description: "Headings build the table of contents. Drag sections to reorder them.",
                components: { RowLabel: "/payload/admin/RowLabel#RowLabel" },
              },
              fields: [
                {
                  name: "heading",
                  type: "text",
                  admin: { description: "Leave empty for opening paragraphs without a heading." },
                },
                { name: "body", type: "richText", editor: bodyEditor, required: true, label: "Text" },
              ],
            },
          ],
        },
        { label: "SEO", fields: [seoField] },
      ],
    },
    slugField("title"),
    {
      name: "publishedAt",
      type: "date",
      required: true,
      label: "Date shown on the post",
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayOnly" },
        description: "Also decides the order. It doesn't schedule publishing.",
      },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "Feature at the top of News",
      admin: { position: "sidebar" },
    },
    {
      name: "readingTime",
      type: "number",
      label: "Reading time (minutes)",
      admin: { readOnly: true, position: "sidebar", description: "Worked out when you save." },
    },
  ],
};
