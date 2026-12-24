import { APIError, type CollectionConfig } from "payload";
import { isAdmin, isAdminFieldLevel } from "@/payload/access/isAdmin";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";
import { isAdminOrSelf } from "@/payload/access/isAdminOrSelf";
import { GROUPS } from "@/payload/admin/groups";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Staff account", plural: "Staff accounts" },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
    cookies: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "Lax",
    },
  },
  admin: {
    group: GROUPS.settings,
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role", "updatedAt"],
    description: "People who can sign in here.",
  },
  access: {
    // Editors can see colleagues' names (to assign leads to them).
    read: isAdminOrEditor,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation, originalDoc }) => {
        // Payload's first-user flow bypasses `access.create` entirely, so
        // without this the very first account would get the "editor"
        // default instead of "admin".
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", req });
          if (totalDocs === 0) return { ...data, role: "admin" };
        }
        // Never let the last admin lose access to the admin panel.
        if (operation === "update" && originalDoc?.role === "admin" && data.role === "editor") {
          const { totalDocs } = await req.payload.count({
            collection: "users",
            where: { role: { equals: "admin" } },
            req,
          });
          if (totalDocs <= 1) {
            throw new APIError("This is the only admin. Make someone else an admin first.", 400, undefined, true);
          }
        }
        return data;
      },
    ],
    beforeDelete: [
      async ({ id, req }) => {
        const others = await req.payload.count({
          collection: "users",
          where: { and: [{ role: { equals: "admin" } }, { id: { not_equals: id } }] },
          req,
        });
        if (others.totalDocs === 0) {
          throw new APIError("You can't delete the only admin account.", 400, undefined, true);
        }
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      admin: {
        description: "Editors manage content and leads. Admins can also delete things and manage staff accounts.",
      },
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      access: {
        update: isAdminFieldLevel,
      },
    },
  ],
};
