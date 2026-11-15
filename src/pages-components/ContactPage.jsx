"use client";

import { useEffect } from "react";
import PageHero from "@/components/shared/PageHero";
import ContactSection from "@/components/sections/contact/ContactSection";
import FAQ from "@/components/sections/FAQ";

const HERO = {
  title: ["Contact Us"],
  description:
    "We value your feedback and would love to hear from you. Whether you have a question, a comment, or a suggestion, we're here to listen and help in any way we can.",
  images: [
    {
      src: "https://placehold.co/1200x545/0A0A0A/FF5A00?text=Patio+Lounge",
      alt: "Outdoor lounge designed by Pinnacle",
    },
  ],
};

export default function ContactPage() {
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
        title={HERO.title}
        description={HERO.description}
        images={HERO.images}
        descriptionMaxWidthClass="lg:max-w-[560px]"
      />
      <ContactSection />
      <FAQ className="pt-16 pb-20 lg:pt-24 lg:pb-28" />
    </>
  );
}
