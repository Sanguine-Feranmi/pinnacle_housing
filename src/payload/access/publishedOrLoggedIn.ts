import type { Access } from "payload";

// Public visitors only see published docs; any logged-in admin/editor can
// also see drafts (needed for the admin list view and live preview).
export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true;

  return {
    _status: {
      equals: "published",
    },
  };
};
