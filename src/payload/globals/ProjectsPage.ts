import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { GROUPS } from "@/payload/admin/groups";
import { revalidateGlobalTag } from "@/payload/hooks/revalidate";

export const ProjectsPage: GlobalConfig = {
  slug: "projectsPage",
  label: "Projects page",
  admin: { group: GROUPS.pages, description: "The map and headings on the Projects page. Projects and their pins are edited under Content." },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalTag("projectsPage")],
  },
  fields: [
    {
      name: "mapImage",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Map picture",
      admin: { description: "If you change it, check every project's map pin: they mark positions on this picture." },
    },
    { name: "sectionTitle", type: "text", required: true, label: "Heading" },
    { name: "sectionDescription", type: "textarea", label: "Introduction" },
  ],
};
