import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { validateLink } from "@/payload/fields/link";

export const NotFoundPage: GlobalConfig = {
  slug: "notFoundPage",
  label: "“Page not found” page",
  admin: { group: GROUPS.pages, description: "What visitors see when a link is wrong or old." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("notFoundPage")],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "code", type: "text", required: true, defaultValue: "404", admin: { width: "30%" } },
        { name: "title", type: "text", required: true, label: "Message", admin: { width: "70%" } },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "ctaLabel", type: "text", required: true, label: "Button text", admin: { width: "50%" } },
        {
          name: "ctaHref",
          type: "text",
          required: true,
          label: "Button goes to",
          validate: validateLink,
          admin: { width: "50%", placeholder: "/" },
        },
      ],
    },
  ],
};
