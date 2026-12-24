"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Send } from "lucide-react";
import Container from "@/components/shared/Container";
import Logo from "@/components/shared/Logo";
import { Input } from "@/components/ui/input";
import { useSite } from "@/lib/content/SiteContext";
import Facebook from "@/components/shared/icons/Facebook";
import Linkedin from "@/components/shared/icons/Linkedin";
import Twitter from "@/components/shared/icons/Twitter";
import Youtube from "@/components/shared/icons/Youtube";

const SOCIAL_ICONS = { facebook: Facebook, linkedin: Linkedin, twitter: Twitter, youtube: Youtube };

function EmailForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const formElement = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/forms/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Asking to subscribe is the consent the schema requires.
        body: JSON.stringify({ email: new FormData(formElement).get("email"), consent: true }),
      });
      if (!res.ok) throw new Error("Request failed");
      formElement.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-6 flex h-11 w-[260px] items-center gap-2 rounded-md border border-input px-3">
        <label htmlFor="footer-email" className="sr-only">
          Enter your email
        </label>
        <Mail size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
        <Input
          id="footer-email"
          name="email"
          type="email"
          required
          placeholder="Enter Your Email"
          className="h-full border-0 bg-transparent p-0 focus-visible:ring-0"
        />
        <button type="submit" aria-label="Subscribe" className="shrink-0 text-white">
          <Send size={16} />
        </button>
      </form>
      <p role="status" className="mt-2 max-w-[260px] text-xs text-ink empty:hidden">
        {status === "done" && "Thank you, you're subscribed."}
        {status === "error" && "That didn't work. Please check the address and try again."}
      </p>
    </>
  );
}

export default function Footer() {
  const { socials, footerColumns, copyright } = useSite();

  return (
    <footer className="pt-16">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:gap-0 lg:grid-cols-[1fr_3fr]">
          <div>
            <Logo />
            <EmailForm />
          </div>

          <div className="grid grid-cols-3 gap-8 md:mt-12 md:grid-cols-5 md:gap-4 lg:mt-0 lg:grid-cols-5 lg:gap-8">
            {footerColumns.map((col, i) => (
              <div key={col.heading} className={i === 3 ? "col-span-2 md:col-span-1" : ""}>
                <h3 className="text-base font-normal text-muted-foreground md:text-xs">{col.heading}</h3>
                <ul className="mt-5 space-y-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-white hover:text-brand md:text-xs">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="mt-16 bg-[#1A1A1A]">
        <Container className="flex flex-col gap-3 py-4 md:h-14 md:flex-row md:items-center md:justify-between md:py-0">
          <div className="order-2 flex items-center gap-2 md:order-1">
            <p className="text-xs text-muted-foreground">{copyright}</p>
          </div>
          <div className="order-1 flex items-center gap-2 md:order-2">
            {socials
              .filter((social) => SOCIAL_ICONS[social.id])
              .map((social) => {
                const Icon = SOCIAL_ICONS[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-8 items-center justify-center rounded-md bg-black text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
          </div>
        </Container>
      </div>
    </footer>
  );
}
