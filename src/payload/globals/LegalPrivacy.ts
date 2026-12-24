import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { legalEditor } from "@/payload/fields/richText";

export const LegalPrivacy: GlobalConfig = {
  slug: "legalPrivacy",
  label: "Privacy policy",
  admin: { group: GROUPS.pages, description: "Shown at /privacy." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("legal")],
  },
  fields: [
    { name: "title", type: "text", required: true, defaultValue: "Privacy Policy" },
    {
      name: "lastUpdated",
      type: "date",
      required: true,
      label: "Last updated",
      admin: { date: { pickerAppearance: "dayOnly" }, description: "Change this whenever you change the text." },
    },
    { name: "body", type: "richText", editor: legalEditor, required: true, label: "Text" },
  ],
};
