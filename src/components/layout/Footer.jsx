"use client";

import Link from "next/link";
import { Mail, Send } from "lucide-react";
import Container from "@/components/shared/Container";
import Logo from "@/components/shared/Logo";
import { Input } from "@/components/ui/input";
import { footerColumns } from "@/data/homepage";
import { socials } from "@/data/site";
import Facebook from "@/components/shared/icons/Facebook";
import Linkedin from "@/components/shared/icons/Linkedin";
import Twitter from "@/components/shared/icons/Twitter";
import Youtube from "@/components/shared/icons/Youtube";

const SOCIAL_ICONS = { facebook: Facebook, linkedin: Linkedin, twitter: Twitter, youtube: Youtube };

function EmailForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    console.log("Newsletter signup:", email);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex h-11 w-[260px] items-center gap-2 rounded-md border border-input px-3">
      <label htmlFor="footer-email" className="sr-only">
        Enter your email
      </label>
      <Mail size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
      <Input
        id="footer-email"
        name="email"
        type="email"
        placeholder="Enter Your Email"
        className="h-full border-0 bg-transparent p-0 focus-visible:ring-0"
      />
      <button type="submit" aria-label="Subscribe" className="shrink-0 text-white">
        <Send size={16} />
      </button>
    </form>
  );
}

export default function Footer() {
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
            <p className="text-xs text-muted-foreground">@2024 Pinnacle. All Rights Reserved.</p>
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
