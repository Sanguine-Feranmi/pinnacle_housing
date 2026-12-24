import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Faqs: CollectionConfig = {
  slug: "faqs",
  labels: { singular: "FAQ", plural: "FAQs" },
  orderable: true,
  admin: {
    group: GROUPS.content,
    useAsTitle: "question",
    defaultColumns: ["question", "answer", "updatedAt"],
    listSearchableFields: ["question", "answer"],
    description: "Shown on the Home and Contact pages. Drag rows to reorder them.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("faqs")],
    afterDelete: [revalidateDocDeleteTag("faqs")],
  },
  fields: [
    { name: "question", type: "text", required: true },
    { name: "answer", type: "textarea", required: true, admin: { rows: 6 } },
  ],
};
