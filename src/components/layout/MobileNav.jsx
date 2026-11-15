"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button, buttonClassName } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { navLinks } from "@/data/homepage";
import { isNavLinkActive } from "@/components/layout/Navbar";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function close() {
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" className="size-10 lg:hidden" aria-label="Open menu">
            <Menu size={20} />
          </Button>
        }
      />
      <SheetContent side="right" className="bg-black">
        <SheetHeader>
          <SheetTitle className="text-white" render={<span />}>
            Menu
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Main" className="flex flex-col px-4">
          {navLinks.map((link) => {
            const active = isNavLinkActive(pathname, link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                onClick={close}
                className="border-b border-white/10 py-3 text-lg text-white last:border-b-0"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <SheetFooter>
          <Link href="/contact" onClick={close} className={buttonClassName({ variant: "dark", className: "w-full" })}>
            Contact us
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
