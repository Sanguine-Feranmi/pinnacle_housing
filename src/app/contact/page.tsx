import type { Metadata } from "next";
import ContactPage from "@/pages-components/ContactPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | Pinnacle",
  description: "Get in touch with Pinnacle — reach us by phone, email, or send us a project inquiry.",
};

export default async function Page() {
  const [hero, faqs, home] = await Promise.all([getContent("contactPage"), getContent("faqs"), getContent("home")]);

  return <ContactPage hero={hero} faqs={faqs} faqTitle={home.sections.faq.title} />;
}
