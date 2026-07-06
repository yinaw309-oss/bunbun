"use client";

import { useCms } from "@/components/cms-provider";
import Link from "next/link";
import { LayoutDashboard, Menu, Sparkles } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const { state } = useCms();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cocoa/10 bg-cream/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white shadow-soft">
            <Sparkles className="size-5 text-cocoa" />
          </span>
          <span>
            <span className="block font-serif text-2xl leading-none">{state.brand.name}</span>
            <span className="hidden text-xs uppercase tracking-[0.22em] text-cocoa sm:block">Brand Template</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-cocoa md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="hidden items-center gap-2 rounded-full border border-cocoa/15 bg-white/60 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white md:inline-flex"
          >
            <LayoutDashboard className="size-4" />
            Admin
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((next) => !next)}
            className="grid size-10 place-items-center rounded-full border border-cocoa/15 bg-white/60 md:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-cocoa/10 bg-cream px-5 py-4 md:hidden">
          <div className="grid gap-3 text-sm font-semibold text-cocoa">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setOpen(false)}>
              Admin
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
