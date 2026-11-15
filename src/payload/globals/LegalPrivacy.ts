import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { legalEditor } from "@/payload/fields/richText";

export const LegalPrivacy: GlobalConfig = {
  slug: "legalPrivacy",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("legal")],
  },
  fields: [
    { name: "title", type: "text", required: true, defaultValue: "Privacy Policy" },
    { name: "lastUpdated", type: "date", required: true },
    { name: "body", type: "richText", editor: legalEditor, required: true },
  ],
};
