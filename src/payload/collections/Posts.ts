import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { publishedOrLoggedIn } from "@/payload/access/publishedOrLoggedIn";
import { slugField } from "@/payload/fields/slug";
import { seoField } from "@/payload/fields/seo";
import { bodyEditor } from "@/payload/fields/richText";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";
import { computeReadingTime } from "@/payload/hooks/readingTime";

export const Posts: CollectionConfig = {
  slug: "posts",
  defaultSort: "-publishedAt",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt", "_status", "updatedAt"],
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
    beforeChange: [computeReadingTime],
    afterChange: [revalidateDocTag("posts")],
    afterDelete: [revalidateDocDeleteTag("posts")],
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    { name: "excerpt", type: "textarea", required: true, maxLength: 300 },
    { name: "intro", type: "textarea", required: true },
    { name: "category", type: "relationship", relationTo: "postCategories", required: true },
    { name: "author", type: "relationship", relationTo: "authors" },
    { name: "publishedAt", type: "date", required: true, defaultValue: () => new Date().toISOString() },
    { name: "cardImage", type: "upload", relationTo: "media" },
    { name: "heroImage", type: "upload", relationTo: "media" },
    { name: "featured", type: "checkbox", defaultValue: false },
    {
      name: "sections",
      type: "array",
      fields: [
        { name: "heading", type: "text" },
        { name: "body", type: "richText", editor: bodyEditor, required: true },
      ],
    },
    {
      name: "readingTime",
      type: "number",
      admin: { readOnly: true, position: "sidebar" },
    },
    seoField,
  ],
};
