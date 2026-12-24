import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const BlogPage: GlobalConfig = {
  slug: "blogPage",
  label: "News page",
  admin: { group: GROUPS.pages, description: "Headings on the News page. Posts are edited under Content." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("blogPage")],
  },
  fields: [
    { name: "heroTitle", type: "text", required: true, label: "Headline" },
    { name: "heroDescription", type: "textarea", label: "Introduction" },
    { name: "listingTitle", type: "text", required: true, label: "Heading above the list" },
  ],
};
