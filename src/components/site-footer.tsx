"use client";

import { useCms } from "@/components/cms-provider";
import Link from "next/link";

export function SiteFooter() {
  const { state } = useCms();

  return (
    <footer className="border-t border-cocoa/10 bg-[#fffaf4]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.5fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-serif text-3xl">{state.brand.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-cocoa">{state.brand.description}</p>
        </div>
        <div className="grid gap-2 text-sm text-cocoa">
          <p className="font-semibold text-ink">Template</p>
          <Link href="/collections">Collections</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin">Admin demo</Link>
        </div>
        <div className="grid gap-2 text-sm text-cocoa">
          <p className="font-semibold text-ink">Contact</p>
          <span>{state.brand.email}</span>
          <span>{state.brand.instagram}</span>
          <span>{state.brand.tiktok}</span>
        </div>
      </div>
    </footer>
  );
}
