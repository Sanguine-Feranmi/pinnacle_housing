import { randomUUID } from "node:crypto";
import { getPayload } from "payload";
import config from "@/payload/payload.config";
import { getClientIp, hashIp } from "@/lib/security/hashIp";
import { rateLimit } from "@/lib/security/rateLimit";
import { newsletterSchema } from "@/lib/validation/newsletterSchema";

export async function POST(request: Request) {
  const { success } = await rateLimit("newsletter", hashIp(getClientIp(request)), 5, "10m");
  if (!success) return Response.json({ ok: false }, { status: 429 });

  const result = newsletterSchema.safeParse(await request.json().catch(() => null));
  if (!result.success) return Response.json({ ok: false }, { status: 400 });

  const { email, source, website } = result.data;
  if (website) return Response.json({ ok: true });

  const payload = await getPayload({ config });
  const data = { status: "subscribed" as const, consentAt: new Date().toISOString(), source };
  const { docs } = await payload.find({ collection: "subscribers", where: { email: { equals: email } }, limit: 1 });

  if (!docs[0]) {
    await payload.create({ collection: "subscribers", data: { email, unsubscribeToken: randomUUID(), ...data } });
  } else if (docs[0].status !== "subscribed") {
    await payload.update({ collection: "subscribers", id: docs[0].id, data });
  }

  // Same answer either way, so this can't be used to look up who subscribes.
  return Response.json({ ok: true });
}
