import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const NotFoundPage: GlobalConfig = {
  slug: "notFoundPage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("notFoundPage")],
  },
  fields: [
    { name: "code", type: "text", required: true, defaultValue: "404" },
    { name: "title", type: "text", required: true },
    { name: "ctaLabel", type: "text", required: true },
    { name: "ctaHref", type: "text", required: true },
  ],
};
