import "@payloadcms/next/css";
import type { ServerFunctionClient } from "payload";
import { connection } from "next/server";
import config from "@/payload/payload.config";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import { importMap } from "./admin/importMap";
import "./custom.scss";

type Args = {
  children: React.ReactNode;
};

const serverFunction: ServerFunctionClient = async function (args) {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};

// Payload's own RootLayout reads new Date() while rendering (for things like
// session expiry), which Cache Components refuses to prerender as a static
// value. The admin panel is auth-gated and never meant to be static anyway,
// so opt this segment out of prerendering entirely instead of touching
// Payload's internals.
export default async function Layout({ children }: Args) {
  await connection();
  return (
    <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}
