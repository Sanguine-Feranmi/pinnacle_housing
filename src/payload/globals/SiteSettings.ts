import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "siteSettings",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("settings")],
  },
  fields: [
    {
      name: "contact",
      type: "group",
      fields: [
        { name: "email", type: "email", required: true },
        { name: "phone", type: "text", required: true },
        { name: "phoneE164", type: "text", required: true },
        { name: "address", type: "text", required: true },
        { name: "mapsUrl", type: "text" },
      ],
    },
    {
      name: "socials",
      type: "group",
      fields: [
        { name: "facebook", type: "text" },
        { name: "x", type: "text" },
        { name: "linkedin", type: "text" },
        { name: "instagram", type: "text" },
        { name: "youtube", type: "text" },
      ],
    },
    {
      name: "inquiryRecipients",
      type: "array",
      fields: [{ name: "email", type: "email", required: true }],
    },
    {
      name: "inquiryForm",
      type: "group",
      fields: [
        {
          name: "budgets",
          type: "array",
          fields: [{ name: "label", type: "text", required: true }],
        },
      ],
    },
    {
      name: "footerCopyrightTemplate",
      type: "text",
      defaultValue: "@{year} Pinnacle. All Rights Reserved.",
      admin: { description: "Use {year} as a placeholder for the current year." },
    },
  ],
};
