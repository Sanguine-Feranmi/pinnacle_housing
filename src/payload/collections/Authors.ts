import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Authors: CollectionConfig = {
  slug: "authors",
  labels: { singular: "Author", plural: "Authors" },
  admin: {
    group: GROUPS.options,
    useAsTitle: "name",
    defaultColumns: ["name", "avatar", "updatedAt"],
    description: "People credited on blog posts.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("authors")],
    afterDelete: [revalidateDocDeleteTag("authors")],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "avatar",
      type: "upload",
      relationTo: "media",
      label: "Photo",
      admin: { description: "Shown as a small circle. Without one, the first letter of the name is used." },
    },
  ],
};
