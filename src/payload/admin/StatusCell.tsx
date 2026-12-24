"use client";

import { statusLabel } from "./inquiryStatus";

export function StatusBadge({ status }: { status?: string | null }) {
  return <span className={`pin-status pin-status--${status ?? "none"}`}>{statusLabel(status)}</span>;
}

export function StatusCell({ cellData }: { cellData?: string | null }) {
  return <StatusBadge status={cellData} />;
}
