import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { orderField } from "@/payload/fields/order";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "company", "showOnHome", "showOnAbout", "order"],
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
    { name: "quote", type: "textarea", required: true },
    { name: "name", type: "text", required: true },
    { name: "role", type: "text" },
    { name: "company", type: "text" },
    { name: "avatar", type: "upload", relationTo: "media" },
    { name: "rating", type: "number", min: 1, max: 5, admin: { step: 0.5 } },
    orderField,
    { name: "showOnHome", type: "checkbox", defaultValue: false },
    { name: "showOnAbout", type: "checkbox", defaultValue: false },
  ],
};
