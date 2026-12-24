"use client";

import { useRowLabel } from "@payloadcms/ui";

type Row = { heading?: string; title?: string; label?: string; name?: string; value?: string; email?: string };

// Shows what is in a collapsed row ("Conclusion") instead of "Section 05".
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Row>();
  const text = data?.heading || data?.title || data?.label || data?.name || data?.email;
  return <span>{text || `Item ${(rowNumber ?? 0) + 1} (no heading)`}</span>;
}

export function HistoryRowLabel() {
  const { data } = useRowLabel<{ event?: string; by?: string; at?: string }>();
  const at = data?.at ? new Date(data.at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }) : "";
  return <span suppressHydrationWarning>{[data?.event, data?.by, at].filter(Boolean).join(" · ")}</span>;
}
