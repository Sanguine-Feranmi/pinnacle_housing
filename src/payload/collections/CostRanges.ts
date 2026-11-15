import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { orderField } from "@/payload/fields/order";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const CostRanges: CollectionConfig = {
  slug: "costRanges",
  admin: {
    useAsTitle: "label",
    defaultColumns: ["label", "min", "max", "order"],
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("costRanges")],
    afterDelete: [revalidateDocDeleteTag("costRanges")],
  },
  fields: [
    { name: "label", type: "text", required: true },
    { name: "min", type: "number", required: true },
    { name: "max", type: "number" },
    orderField,
  ],
};
