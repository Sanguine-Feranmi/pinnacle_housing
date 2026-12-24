// One list for the select options, the coloured labels and the dashboard.
export const INQUIRY_STATUSES = [
  { value: "new", label: "New", hint: "Nobody has replied yet" },
  { value: "contacted", label: "Contacted", hint: "Waiting on the client" },
  { value: "qualified", label: "Qualified", hint: "A real opportunity" },
  { value: "closed", label: "Closed", hint: "Nothing left to do" },
] as const;

export function statusLabel(value?: string | null): string {
  return INQUIRY_STATUSES.find((s) => s.value === value)?.label ?? "None";
}
