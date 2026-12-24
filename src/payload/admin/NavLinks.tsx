import Link from "next/link";
import type { Payload } from "payload";

// Top of the sidebar: home, the site itself, and leads nobody has answered.
export async function NavLinks({ payload, user }: { payload: Payload; user?: unknown }) {
  if (!user) return null;
  const { totalDocs } = await payload.count({ collection: "inquiries", where: { status: { equals: "new" } } });

  return (
    <div className="pin-nav">
      <Link href="/admin">Dashboard</Link>
      <a href="/" target="_blank" rel="noopener noreferrer">
        Open website
      </a>
      {totalDocs > 0 && (
        <Link href="/admin/collections/inquiries?where[or][0][and][0][status][equals]=new" className="pin-nav__alert">
          {totalDocs} new {totalDocs === 1 ? "inquiry" : "inquiries"}
        </Link>
      )}
    </div>
  );
}
