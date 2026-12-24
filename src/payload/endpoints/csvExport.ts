import type { CollectionSlug, Endpoint, Where } from "payload";

type Row = Record<string, unknown>;
type Column = [heading: string, value: (doc: Row) => unknown];

function cell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  // Dates as 2026-01-31 14:05 (UTC), which spreadsheets recognise.
  if (/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(text)) text = text.slice(0, 16).replace("T", " ");
  // Visitors write some of these values. A leading = + - @ would be run as a
  // formula by Excel, so it is stored as text. Plain phone numbers are safe.
  if (/^[=+\-@\t\r]/.test(text) && !/^\+\d+$/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

// GET /api/<collection>/export: the rows currently matching the list's search
// and filters, as a spreadsheet. Runs with the signed-in user's permissions.
export function csvExportEndpoint({
  collection,
  searchFields,
  columns,
}: {
  collection: CollectionSlug;
  searchFields: string[];
  columns: Column[];
}): Omit<Endpoint, "root"> {
  return {
    path: "/export",
    method: "get",
    handler: async (req) => {
      if (!req.user) return Response.json({ errors: [{ message: "Please sign in." }] }, { status: 401 });

      const conditions: Where[] = [];
      if (req.query?.where) conditions.push(req.query.where as Where);
      const search = req.query?.search;
      if (typeof search === "string" && search) {
        conditions.push({ or: searchFields.map((field) => ({ [field]: { like: search } })) });
      }

      const { docs } = await req.payload.find({
        collection,
        where: conditions.length ? { and: conditions } : {},
        sort: "-createdAt",
        depth: 1,
        pagination: false,
        overrideAccess: false,
        req,
      });

      const lines = [
        columns.map(([heading]) => cell(heading)).join(","),
        ...docs.map((doc) => columns.map(([, value]) => cell(value(doc as unknown as Row))).join(",")),
      ];
      const date = new Date().toISOString().slice(0, 10);

      // The leading BOM makes Excel read accented names correctly.
      return new Response("\uFEFF" + lines.join("\r\n"), {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${collection}-${date}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    },
  };
}
