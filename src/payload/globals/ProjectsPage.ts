import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const ProjectsPage: GlobalConfig = {
  slug: "projectsPage",
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("projectsPage")],
  },
  fields: [
    { name: "mapImage", type: "upload", relationTo: "media", required: true },
    { name: "sectionTitle", type: "text", required: true },
    { name: "sectionDescription", type: "textarea" },
  ],
};
