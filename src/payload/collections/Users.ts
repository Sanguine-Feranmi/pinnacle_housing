import type { CollectionConfig } from "payload";
import { isAdmin, isAdminFieldLevel } from "@/payload/access/isAdmin";
import { isAdminOrEditor } from "@/payload/access/isAdminOrEditor";

export const Users: CollectionConfig = {
  slug: "users",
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
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
  },
  access: {
    read: isAdminOrEditor,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        // Payload's first-user flow bypasses `access.create` entirely, so
        // without this the very first account would get the "editor"
        // default instead of "admin".
        if (operation === "create") {
          const { totalDocs } = await req.payload.find({
            collection: "users",
            limit: 0,
            pagination: false,
          });
          if (totalDocs === 0) {
            return { ...data, role: "admin" };
          }
        }
        return data;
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
