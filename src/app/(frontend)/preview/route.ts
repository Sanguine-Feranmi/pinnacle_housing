import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@/payload/payload.config";

const PATHS: Record<string, string> = { projects: "/projects", posts: "/news", services: "/services" };

// The admin's Preview button. Drafts are only shown to signed-in staff.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const base = PATHS[searchParams.get("type") ?? ""];
  const slug = searchParams.get("slug") ?? "";
  if (!base || !/^[a-z0-9-]+$/.test(slug)) return new Response("Unknown page.", { status: 400 });

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Please sign in to the admin first.", { status: 401 });

  (await draftMode()).enable();
  redirect(`${base}/${slug}`);
}
