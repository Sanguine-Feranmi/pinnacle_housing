import { NextResponse } from "next/server";
import { ALL_FIELDS, createInquirySchema } from "@/lib/validation/inquirySchema";

// Minimal stub: validates the payload with the same zod schema used on the
// client and returns 200. No email/DB integration yet. `location` is kept
// optional here since the Contact page's compact form doesn't always
// require it (see inquirySchema.js).
const serverSchema = createInquirySchema(ALL_FIELDS, { relaxLocation: true });

export async function POST(request: Request) {
  const body = await request.json();
  const result = serverSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ ok: false, errors: result.error.flatten() }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
