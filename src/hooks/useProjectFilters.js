"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const KEYS = ["q", "location", "type", "cost"];

// Syncs the search/filter state with the URL's query string so results are
// shareable and survive a reload.
export function useProjectFilters() {
  const router = useRouter();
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
      router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
    },
    [router, pathname]
  );

  return { filters, setFilters };
}
