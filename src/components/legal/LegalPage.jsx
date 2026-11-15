"use client";

import { useEffect } from "react";
import CtaBanner from "@/components/sections/CtaBanner";
import LegalHero from "@/components/legal/LegalHero";
import LegalContent from "@/components/legal/LegalContent";

export default function LegalPage({ content }) {
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, []);

  return (
    <>
      <LegalHero title={content.title} lastUpdated={content.lastUpdated} />
      <LegalContent blocks={content.blocks} />
      <CtaBanner />
    </>
  );
}
