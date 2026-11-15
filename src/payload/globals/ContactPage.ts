import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const ContactPage: GlobalConfig = {
  slug: "contactPage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("contactPage")],
  },
  fields: [
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { name: "image", type: "upload", relationTo: "media", required: true },
      ],
    },
  ],
};
