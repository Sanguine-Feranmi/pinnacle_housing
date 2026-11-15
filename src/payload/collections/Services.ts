import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { publishedOrLoggedIn } from "@/payload/access/publishedOrLoggedIn";
import { slugField } from "@/payload/fields/slug";
import { orderField } from "@/payload/fields/order";
import { seoField } from "@/payload/fields/seo";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Services: CollectionConfig = {
  slug: "services",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "order", "_status", "updatedAt"],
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
    afterChange: [revalidateDocTag("services")],
    afterDelete: [revalidateDocDeleteTag("services")],
  },
  fields: [
    { name: "title", type: "text", required: true },
    slugField("title"),
    orderField,
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { name: "image", type: "upload", relationTo: "media", required: true },
      ],
    },
    { name: "ctaLabel", type: "text", defaultValue: "Schedule a Call" },
    { name: "intro", type: "textarea" },
    {
      name: "subServices",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { name: "image", type: "upload", relationTo: "media" },
        { name: "homeCardDescription", type: "text" },
      ],
    },
    { name: "homeTabLabel", type: "text", required: true },
    seoField,
  ],
};
