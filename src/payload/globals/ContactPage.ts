import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const ContactPage: GlobalConfig = {
  slug: "contactPage",
  label: "Contact page",
  admin: { group: GROUPS.pages, description: "The phone, email, address and social links are in Settings." },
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
      label: false,
      admin: { hideGutter: true },
      fields: [
        { name: "title", type: "textarea", required: true, label: "Headline", admin: { rows: 2, description: "Press Enter to start a new line on the site." } },
        { name: "description", type: "textarea", required: true },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          label: "Picture",
          admin: { description: "At least 1600 px wide." },
        },
      ],
    },
  ],
};
