"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  // The current URL never changes without a full remount of the page tree
  // in this app, so there's nothing to subscribe to — just satisfy the API.
  return () => {};
}

// The current page's full URL, computed synchronously on the client during
// render (no effect, so no post-hydration setState) and "" on the server.
export function useCurrentUrl() {
  return useSyncExternalStore(subscribe, () => window.location.href, () => "");
}
