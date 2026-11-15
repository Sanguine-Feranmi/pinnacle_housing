"use client";

import { Card } from "@/components/ui/card";

// `sections` is built from the article's actual headings (id + heading
// pairs) by the caller — never hardcoded here — so the list can't drift
// out of sync with the article.
export default function TableOfContents({ sections }) {
  function handleClick(event, id) {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return (
    <Card className="rounded-lg border border-border bg-black p-6 ring-0">
      <nav aria-label="Table of contents">
        <h2 className="font-display text-lg font-semibold text-white lg:text-xl">Table of content</h2>
        <div className="mt-4 mb-5 border-b border-[#2A2A2A]" />
        <ol className="space-y-3 lg:space-y-4">
          {sections.map((section, i) => (
            <li key={section.id} className="flex gap-2 text-sm text-ink lg:text-base">
              <span className="shrink-0">{i + 1}.</span>
              <a
                href={`#${section.id}`}
                onClick={(event) => handleClick(event, section.id)}
                className="hover:text-white"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </Card>
  );
}
