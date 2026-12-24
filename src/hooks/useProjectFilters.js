"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const KEYS = ["q", "location", "type", "cost"];

// Syncs the search/filter state with the URL's query string so results are
// shareable and survive a reload. Filtering is client-side, so this uses
// history.replaceState (which Next.js syncs with useSearchParams) instead of
// router.replace, which would wait on a server round trip for every change.
export function useProjectFilters() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(() => {
    const result = {};
    for (const key of KEYS) result[key] = searchParams.get(key) ?? "";
    return result;
  }, [searchParams]);

  const setFilters = useCallback(
    (next) => {
      const params = new URLSearchParams();
      for (const key of KEYS) {
        if (next[key]) params.set(key, next[key]);
      }
      const query = params.toString();
      window.history.replaceState(null, "", `${pathname}${query ? `?${query}` : ""}`);
    },
    [pathname]
  );

  return { filters, setFilters };
}
