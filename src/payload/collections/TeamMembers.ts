import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

export const TeamMembers: CollectionConfig = {
  slug: "teamMembers",
  labels: { singular: "Team member", plural: "Team members" },
  orderable: true,
  admin: {
    group: GROUPS.content,
    useAsTitle: "name",
    defaultColumns: ["name", "role", "photo", "updatedAt"],
    listSearchableFields: ["name", "role"],
    description: "Shown on the About page. Drag rows to reorder them.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("team")],
    afterDelete: [revalidateDocDeleteTag("team")],
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        { name: "role", type: "text", required: true, label: "Job title", admin: { width: "50%" } },
      ],
    },
    { name: "bio", type: "textarea", admin: { rows: 4, description: "One or two sentences." } },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: { description: "Cropped from the top to a 5:4 shape, so keep the face in the upper half." },
    },
  ],
};
