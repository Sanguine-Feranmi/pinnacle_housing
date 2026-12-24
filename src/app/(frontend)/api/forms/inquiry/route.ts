import { after } from "next/server";
import { getPayload } from "payload";
import { render } from "@react-email/components";
import config from "@/payload/payload.config";
import { InquiryAdminEmail } from "@/emails/InquiryAdminEmail";
import { InquiryConfirmationEmail } from "@/emails/InquiryConfirmationEmail";
import { getContent } from "@/lib/content";
import type { Option } from "@/lib/content/types";
import { getClientIp, hashIp } from "@/lib/security/hashIp";
import { rateLimit } from "@/lib/security/rateLimit";
import { ALL_FIELDS, createInquirySchema, normalizePhone } from "@/lib/validation/inquirySchema";

// This route is deliberately not /api/inquiries: that address belongs to
// Payload, whose admin uses it to edit and delete inquiries in bulk.

// Location stays optional: the Contact page only asks for it on phones.
const schema = createInquirySchema(ALL_FIELDS, { relaxLocation: true });

const fail = (status: number, message: string, errors: Record<string, string> = {}) =>
  Response.json({ ok: false, message, errors }, { status });

// Staff should read "$500K - $1M", not the option's internal value.
const labelFor = (options: Option[], value?: string) =>
  options.find((option) => option.value === value)?.label ?? value?.slice(0, 120);

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { success } = await rateLimit("inquiry", hashIp(ip), 5, "10m");
  if (!success) return fail(429, "You've sent several inquiries. Please wait a few minutes and try again.");

  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);
  if (!result.success) {
    const errors = Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
    return fail(400, "Please check the form and try again.", errors);
  }

  const data = result.data;
  // A filled-in honeypot is a bot. Answer as usual so it learns nothing.
  if (data.website) return Response.json({ ok: true });

  const phone = normalizePhone(data.phone, data.countryCode);
  if (!phone) return fail(400, "Please check the form and try again.", { phone: "Enter a valid phone number" });

  const [settings, services] = await Promise.all([getContent("settings"), getContent("services")]);
  const lead = {
    name: data.name as string,
    email: data.email as string,
    phone,
    budget: labelFor(settings.budgets, data.budget),
    location: labelFor(settings.locations, data.location) || undefined,
    service:
      labelFor(services.map(({ slug, title }) => ({ value: slug, label: title })), data.service) ?? "Not specified",
    message: data.message || undefined,
  };

  const payload = await getPayload({ config });
  let id: number;
  try {
    const doc = await payload.create({
      collection: "inquiries",
      data: {
        ...lead,
        countryCode: data.countryCode,
        status: "new",
        source: data.source ?? "other",
        sourcePath: data.sourcePath,
        consent: true,
        consentAt: new Date().toISOString(),
        ipHash: hashIp(ip),
        userAgent: request.headers.get("user-agent")?.slice(0, 300),
      },
    });
    id = doc.id;
  } catch (error) {
    payload.logger.error({ err: error, msg: "Could not save an inquiry" });
    return fail(500, "We couldn't save your inquiry. Please try again, or call us instead.");
  }

  // The lead is safe by now, so the visitor doesn't wait for the emails.
  after(async () => {
    const emailStatus = await sendEmails(payload, id, lead, data.source ?? "other");
    await payload.update({ collection: "inquiries", id, data: { emailStatus } }).catch(() => {});
  });

  return Response.json({ ok: true });
}

type Lead = { name: string; email: string; phone: string; budget?: string; location?: string; service: string; message?: string };

async function sendEmails(
  payload: Awaited<ReturnType<typeof getPayload>>,
  id: number,
  lead: Lead,
  source: string
): Promise<"sent" | "failed" | "skipped"> {
  if (!process.env.RESEND_API_KEY) return "skipped";

  const { inquiryRecipients } = await payload.findGlobal({ slug: "siteSettings", depth: 0 });
  const to = (inquiryRecipients ?? []).map(({ email }) => email);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const results = await Promise.allSettled([
    ...(to.length
      ? [
          render(InquiryAdminEmail({ id: String(id), ...lead, source, siteUrl })).then((html) =>
            payload.sendEmail({ to, replyTo: lead.email, subject: `New inquiry: ${lead.service}, ${lead.name}`, html })
          ),
        ]
      : []),
    render(InquiryConfirmationEmail({ name: lead.name, service: lead.service })).then((html) =>
      payload.sendEmail({ to: lead.email, subject: "We've received your inquiry", html })
    ),
  ]);

  const failed = results.filter((result) => result.status === "rejected");
  for (const { reason } of failed) payload.logger.error({ err: reason, msg: "Could not send an inquiry email" });
  if (failed.length) return "failed";
  // "Email alert" in the admin means staff were told, not only the visitor.
  return to.length ? "sent" : "skipped";
}
