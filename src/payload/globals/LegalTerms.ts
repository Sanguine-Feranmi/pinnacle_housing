import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";
import { legalEditor } from "@/payload/fields/richText";

export const LegalTerms: GlobalConfig = {
  slug: "legalTerms",
  label: "Terms & conditions",
  admin: { group: GROUPS.pages, description: "Shown at /terms. The inquiry form asks people to agree to this page." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("legal")],
  },
  fields: [
    { name: "title", type: "text", required: true, defaultValue: "Terms & Conditions" },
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
