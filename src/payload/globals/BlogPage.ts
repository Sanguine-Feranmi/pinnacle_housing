import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const BlogPage: GlobalConfig = {
  slug: "blogPage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("blogPage")],
  },
  fields: [
    { name: "heroTitle", type: "text", required: true },
    { name: "heroDescription", type: "textarea" },
    { name: "listingTitle", type: "text", required: true },
  ],
};
