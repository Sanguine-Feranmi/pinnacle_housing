import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";
import { slugField } from "@/payload/fields/slug";

export const PostCategories: CollectionConfig = {
  slug: "postCategories",
  labels: { singular: "Blog category", plural: "Blog categories" },
  admin: {
    group: GROUPS.options,
    useAsTitle: "name",
    defaultColumns: ["name", "filterGroup"],
    description: "The small label on each blog post, and which filter button on the News page it belongs to.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("postCategories")],
    afterDelete: [revalidateDocDeleteTag("postCategories")],
  },
  fields: [
    { name: "name", type: "text", required: true },
    slugField("name"),
    {
      name: "filterGroup",
      type: "select",
      required: true,
      label: "News page filter",
      admin: { description: "Posts in this category appear when a visitor picks this filter." },
      options: [
        { label: "Home Design", value: "home-design" },
        { label: "Sustainability", value: "sustainability" },
        { label: "Renovation", value: "renovation" },
      ],
    },
  ],
};
