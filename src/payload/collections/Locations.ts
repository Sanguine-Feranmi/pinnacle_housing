import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";
import { slugField } from "@/payload/fields/slug";

// No draft workflow for option lists: everything saved is public at once.
export const Locations: CollectionConfig = {
  slug: "locations",
  labels: { singular: "Location", plural: "Locations" },
  orderable: true,
  admin: {
    group: GROUPS.options,
    useAsTitle: "name",
    defaultColumns: ["name", "updatedAt"],
    description: "Places projects can be in, and the choices in the Location filter. Drag rows to reorder them.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    afterChange: [revalidateDocTag("locations")],
    afterDelete: [revalidateDocDeleteTag("locations")],
  },
  fields: [
    { name: "name", type: "text", required: true, admin: { placeholder: "New York, NY" } },
    slugField("name"),
  ],
};
