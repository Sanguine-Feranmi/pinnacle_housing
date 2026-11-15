import type { Access } from "payload";

// Used for collections that must never be reachable via Payload's own REST
// API from the public (inquiries, subscribers): writes happen only through
// our custom route handlers using the Local API with overrideAccess: true.
export const denyAll: Access = () => false;
