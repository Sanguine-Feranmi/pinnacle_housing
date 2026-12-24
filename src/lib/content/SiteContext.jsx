"use client";

import { createContext, useContext } from "react";

const SiteContext = createContext(null);

// Content needed all over the site (contact details, social links, form
// choices, footer, closing banner). Loaded once in app/(frontend)/layout.tsx.
export function SiteProvider({ value, children }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
