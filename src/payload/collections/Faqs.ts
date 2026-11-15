import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { orderField } from "@/payload/fields/order";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Faqs: CollectionConfig = {
  slug: "faqs",
  admin: {
    useAsTitle: "question",
    defaultColumns: ["question", "order"],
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
    { name: "answer", type: "textarea", required: true },
    orderField,
  ],
};
