"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonClassName } from "@/components/ui/button";
import Container from "@/components/shared/Container";
import Logo from "@/components/shared/Logo";
import MobileNav from "@/components/layout/MobileNav";
import { navLinks } from "@/data/homepage";
import { cn } from "@/lib/utils";

export function isNavLinkActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const isContactActive = isNavLinkActive(pathname, "/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between lg:h-[72px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isNavLinkActive(pathname, link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-md px-4 py-2 text-sm text-white transition-colors hover:bg-white/5",
                  active && "border border-input bg-secondary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          aria-current={isContactActive ? "page" : undefined}
          className={buttonClassName({
            variant: "dark",
            className: cn("hidden lg:inline-flex", isContactActive && "border-brand"),
          })}
        >
          Contact us
        </Link>

        <MobileNav />
      </Container>
    </header>
  );
}
