import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  orderable: true,
  admin: {
    group: GROUPS.content,
    useAsTitle: "name",
    defaultColumns: ["name", "company", "showOnHome", "showOnAbout"],
    listSearchableFields: ["name", "company", "quote"],
    description: "Client quotes. Choose which pages each one appears on, and drag rows to reorder them.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("testimonials")],
    afterDelete: [revalidateDocDeleteTag("testimonials")],
  },
  fields: [
    { name: "quote", type: "textarea", required: true, admin: { rows: 4 } },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, label: "Client name", admin: { width: "34%" } },
        { name: "role", type: "text", label: "Job title", admin: { width: "33%" } },
        { name: "company", type: "text", admin: { width: "33%" } },
      ],
    },
    { name: "avatar", type: "upload", relationTo: "media", label: "Photo" },
    {
      name: "showOnHome",
      type: "checkbox",
      defaultValue: true,
      label: "Show on Home page",
      admin: { position: "sidebar" },
    },
    {
      name: "showOnAbout",
      type: "checkbox",
      defaultValue: true,
      label: "Show on About page",
      admin: { position: "sidebar" },
    },
    {
      name: "desktopOnly",
      type: "checkbox",
      defaultValue: false,
      label: "Hide on phones and tablets",
      admin: { position: "sidebar", description: "Keeps the section short on small screens." },
    },
  ],
};
