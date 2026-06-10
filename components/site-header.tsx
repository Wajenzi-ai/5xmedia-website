"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="5X Media home">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-sm font-black text-white">
            5X
          </span>
          <span className="text-base font-bold tracking-wide text-ink">5X Media</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 min-[1180px]:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  active
                    ? "bg-ink text-white"
                    : "text-neutral-700 hover:bg-neutral-100 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 min-[1180px]:flex">
          <Link
            href="/free-audit/"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-neutral-100"
          >
            Free Audit
          </Link>
          <Link
            href="/book-a-call/"
            className="rounded-full bg-electric px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Book a Free Strategy Call
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink min-[1180px]:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-black/10 bg-white min-[1180px]:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink hover:bg-neutral-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid gap-3 border-t border-black/10 pt-4">
              <Link
                href="/free-audit/"
                onClick={() => setOpen(false)}
                className="rounded-full border border-line px-5 py-3 text-center text-sm font-semibold text-ink"
              >
                Free Audit
              </Link>
              <Link
                href="/book-a-call/"
                onClick={() => setOpen(false)}
                className="rounded-full bg-electric px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Book a Free Strategy Call
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
