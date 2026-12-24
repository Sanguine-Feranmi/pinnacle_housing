import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const CostRanges: CollectionConfig = {
  slug: "costRanges",
  labels: { singular: "Cost range", plural: "Cost ranges" },
  orderable: true,
  admin: {
    group: GROUPS.options,
    useAsTitle: "label",
    defaultColumns: ["label", "min", "max"],
    description: "Choices in the Project Cost filter on the Projects page. Drag rows to reorder them.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("costRanges")],
    afterDelete: [revalidateDocDeleteTag("costRanges")],
  },
  fields: [
    {
      name: "label",
      type: "text",
      required: true,
      admin: { placeholder: "$500K - $1M", description: "Exactly as visitors should see it." },
    },
    {
      type: "row",
      fields: [
        { name: "min", type: "number", required: true, min: 0, label: "From", admin: { width: "50%" } },
        {
          name: "max",
          type: "number",
          min: 0,
          label: "To",
          admin: { width: "50%", description: "Leave empty for \"and above\"." },
          validate: (value: unknown, { siblingData }: { siblingData: unknown }) => {
            const min = (siblingData as { min?: number })?.min;
            if (typeof value === "number" && typeof min === "number" && value <= min) {
              return "\"To\" must be higher than \"From\".";
            }
            return true;
          },
        },
      ],
    },
  ],
};
