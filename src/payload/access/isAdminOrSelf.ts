import type { Access } from "payload";

// Admins manage everyone; an editor can only open and update their own
// account (to change their name or password).
export const isAdminOrSelf: Access = ({ req: { user } }) => {
  if (!user) return false;
  if (user.role === "admin") return true;
  return { id: { equals: user.id } };
};
