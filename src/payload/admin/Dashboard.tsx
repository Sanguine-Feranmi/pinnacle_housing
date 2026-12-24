import Link from "next/link";
import type { Payload, Where } from "payload";
import type { User } from "@/payload/payload-types";
import { StatusBadge } from "./StatusCell";
import { INQUIRY_STATUSES } from "./inquiryStatus";

const DAY = 24 * 60 * 60 * 1000;
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

const DRAFTABLE = [
  { slug: "projects", label: "Project" },
  { slug: "posts", label: "Blog post" },
  { slug: "services", label: "Service" },
] as const;

const QUICK_LINKS = [
  ["Add a project", "/admin/collections/projects/create"],
  ["Write a blog post", "/admin/collections/posts/create"],
  ["Upload an image", "/admin/collections/media/create"],
  ["Add a lead by hand", "/admin/collections/inquiries/create"],
  ["Edit the Home page", "/admin/globals/homePage"],
  ["Contact details and social links", "/admin/globals/siteSettings"],
];

const OPEN: Where = { status: { not_equals: "closed" } };

// Things that quietly stop the site from working as expected, each with
// where to fix it.
async function findProblems(payload: Payload, hasContent: boolean) {
  const problems: { text: string; href?: string }[] = [];
  const settings = await payload.findGlobal({ slug: "siteSettings", depth: 0 });

  if (!hasContent) {
    problems.push({
      text: "The website is showing its built-in sample content. Ask your developer to run “npm run seed” to copy it here for editing.",
    });
  }
  if (!process.env.RESEND_API_KEY) {
    problems.push({
      text: "Email isn't set up, so nobody is alerted about new inquiries. They are still saved here. Your developer needs to add RESEND_API_KEY.",
    });
  } else if (!settings.inquiryRecipients?.length) {
    problems.push({
      text: "Nobody is set to receive an email when an inquiry arrives.",
      href: "/admin/globals/siteSettings",
    });
  }
  if (process.env.NODE_ENV === "production" && !process.env.BLOB_READ_WRITE_TOKEN) {
    problems.push({
      text: "Image storage isn't set up. On most hosts, uploaded pictures will vanish at the next release. Your developer needs to add BLOB_READ_WRITE_TOKEN.",
    });
  }
  if (hasContent && !Object.values(settings.socials ?? {}).some(Boolean)) {
    problems.push({
      text: "No social media links are set, so the icons are hidden on the website.",
      href: "/admin/globals/siteSettings",
    });
  }
  return problems;
}

export async function Dashboard({ payload, user }: { payload: Payload; user?: User }) {
  if (!user) return null;

  const now = Date.now();
  const countLeads = (where: Where) =>
    payload.count({ collection: "inquiries", where }).then(({ totalDocs }) => totalDocs);

  const [byStatus, thisMonth, previousMonth, subscribers, due, recent, drafts, published] = await Promise.all([
    Promise.all(INQUIRY_STATUSES.map(({ value }) => countLeads({ status: { equals: value } }))),
    countLeads({ createdAt: { greater_than: new Date(now - 30 * DAY).toISOString() } }),
    countLeads({
      and: [
        { createdAt: { greater_than: new Date(now - 60 * DAY).toISOString() } },
        { createdAt: { less_than_equal: new Date(now - 30 * DAY).toISOString() } },
      ],
    }),
    payload.count({ collection: "subscribers", where: { status: { equals: "subscribed" } } }),
    payload.find({
      collection: "inquiries",
      where: { and: [OPEN, { followUpAt: { less_than_equal: new Date(now).toISOString() } }] },
      sort: "followUpAt",
      limit: 5,
      depth: 0,
    }),
    payload.find({ collection: "inquiries", sort: "-createdAt", limit: 6, depth: 0 }),
    // `draft: true` reads the newest version, so this also finds published
    // pages with edits that haven't been published yet.
    Promise.all(
      DRAFTABLE.map(({ slug, label }) =>
        payload
          .find({ collection: slug, draft: true, where: { _status: { equals: "draft" } }, sort: "-updatedAt", limit: 5, depth: 0 })
          .then(({ docs }) =>
            docs.map((doc) => ({ id: doc.id, slug, label, title: doc.title || "Untitled", updatedAt: doc.updatedAt }))
          )
      )
    ),
    Promise.all(
      DRAFTABLE.map(({ slug }) => payload.count({ collection: slug, where: { _status: { equals: "published" } } }))
    ),
  ]);

  const unfinished = drafts
    .flat()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 6);
  const problems = await findProblems(payload, published.some(({ totalDocs }) => totalDocs > 0));
  const change = thisMonth - previousMonth;

  return (
    <div className="pin-dashboard">
      <header>
        <h1>Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="pin-muted">
          {byStatus[0] > 0
            ? `${byStatus[0]} ${byStatus[0] === 1 ? "person is" : "people are"} waiting for a reply.`
            : "Every inquiry has been answered."}
        </p>
      </header>

      {problems.length > 0 && (
        <section className="pin-panel pin-panel--warning" aria-labelledby="pin-problems">
          <h2 id="pin-problems">Needs attention</h2>
          <ul>
            {problems.map(({ text, href }) => (
              <li key={text}>
                {text} {href && <Link href={href}>Fix this</Link>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="pin-leads">
        <h2 id="pin-leads">Leads</h2>
        <div className="pin-stats">
          {INQUIRY_STATUSES.map(({ value, label, hint }, i) => (
            <Link
              key={value}
              className={`pin-stat pin-stat--${value}`}
              href={`/admin/collections/inquiries?where[or][0][and][0][status][equals]=${value}`}
            >
              <span>{label}</span>
              <strong>{byStatus[i]}</strong>
              <small>{hint}</small>
            </Link>
          ))}
          <Link className="pin-stat" href="/admin/collections/inquiries">
            <span>Last 30 days</span>
            <strong>{thisMonth}</strong>
            <small>
              {change === 0 ? "Same as" : `${Math.abs(change)} ${change > 0 ? "more" : "fewer"} than`} the 30 days before
            </small>
          </Link>
          <Link className="pin-stat" href="/admin/collections/subscribers">
            <span>Newsletter</span>
            <strong>{subscribers.totalDocs}</strong>
            <small>Current subscribers</small>
          </Link>
        </div>
      </section>

      <div className="pin-columns">
        <section className="pin-panel" aria-labelledby="pin-recent">
          <h2 id="pin-recent">Latest inquiries</h2>
          {recent.docs.length === 0 ? (
            <p className="pin-muted">None yet. They appear here when someone fills in the form on the website.</p>
          ) : (
            <ul className="pin-list">
              {recent.docs.map((lead) => (
                <li key={lead.id}>
                  <Link href={`/admin/collections/inquiries/${lead.id}`}>
                    <span>
                      <b>{lead.name}</b>
                      <small>{[lead.service, lead.budget].filter(Boolean).join(", ")}</small>
                    </span>
                    <StatusBadge status={lead.status} />
                    <time dateTime={lead.createdAt}>{day.format(new Date(lead.createdAt))}</time>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="pin-stack">
          {due.docs.length > 0 && (
            <section className="pin-panel" aria-labelledby="pin-due">
              <h2 id="pin-due">Follow up today</h2>
              <ul className="pin-list">
                {due.docs.map((lead) => (
                  <li key={lead.id}>
                    <Link href={`/admin/collections/inquiries/${lead.id}`}>
                      <span>
                        <b>{lead.name}</b>
                        <small>{lead.phone}</small>
                      </span>
                      <time dateTime={lead.followUpAt ?? undefined}>due {day.format(new Date(lead.followUpAt!))}</time>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="pin-panel" aria-labelledby="pin-drafts">
            <h2 id="pin-drafts">Not published yet</h2>
            {unfinished.length === 0 ? (
              <p className="pin-muted">Nothing waiting. Everything you saved is live.</p>
            ) : (
              <ul className="pin-list">
                {unfinished.map((doc) => (
                  <li key={doc.slug + doc.id}>
                    <Link href={`/admin/collections/${doc.slug}/${doc.id}`}>
                      <span>
                        <b>{doc.title}</b>
                        <small>{doc.label}</small>
                      </span>
                      <time dateTime={doc.updatedAt}>{day.format(new Date(doc.updatedAt))}</time>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="pin-panel" aria-labelledby="pin-quick">
            <h2 id="pin-quick">Common tasks</h2>
            <ul className="pin-links">
              {QUICK_LINKS.map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <h2 className="pin-dashboard__all">Everything you can edit</h2>
    </div>
  );
}
