"use client";

import { useEffect } from "react";
import PageHero from "@/components/shared/PageHero";
import ContactSection from "@/components/sections/contact/ContactSection";
import FAQ from "@/components/sections/FAQ";

export default function ContactPage({ hero, faqs, faqTitle }) {
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();

    if (window.location.hash === "#inquiry") {
      const nameInput = document.querySelector('#inquiry input[name="name"]');
      nameInput?.focus();
    }
  }, []);

  return (
    <>
      <PageHero
        layout="stacked"
        title={hero.title}
        description={hero.description}
        images={hero.images}
        descriptionMaxWidthClass="lg:max-w-[560px]"
      />
      <ContactSection />
      <FAQ title={faqTitle} faqs={faqs} className="pt-16 pb-20 lg:pt-24 lg:pb-28" />
    </>
  );
}
