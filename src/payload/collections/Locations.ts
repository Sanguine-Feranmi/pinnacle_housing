import type { CollectionConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdmin } from "@/payload/access/isAdmin";
import { slugField } from "@/payload/fields/slug";
import { orderField } from "@/payload/fields/order";
import { revalidateDocTag, revalidateDocDeleteTag } from "@/payload/hooks/revalidate";

// No draft workflow for option-list collections, so "published" has no
// meaning here — everything saved is immediately public.
export const Locations: CollectionConfig = {
  slug: "locations",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "order"],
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
    { name: "name", type: "text", required: true },
    slugField("name"),
    orderField,
  ],
};
