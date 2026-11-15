import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { slugField } from "@/payload/fields/slug";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const PostCategories: CollectionConfig = {
  slug: "postCategories",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "filterGroup"],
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
      options: [
        { label: "Home Design", value: "home-design" },
        { label: "Sustainability", value: "sustainability" },
        { label: "Renovation", value: "renovation" },
      ],
    },
  ],
};
