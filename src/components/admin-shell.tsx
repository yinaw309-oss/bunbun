"use client";

import { useCms } from "@/components/cms-provider";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Boxes, Image, LayoutDashboard, LogOut, Settings, Tags } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Boxes },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/banners", label: "Banners", icon: Image },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function isAdminLoggedIn() {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem("bunbun-admin-auth") === "true";
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { resetState } = useCms();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.replace("/admin/login");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return <main className="min-h-screen bg-cream px-5 py-20 text-center text-cocoa">Loading admin...</main>;
  }

  return (
    <main className="min-h-screen bg-cream">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[260px_1fr] md:px-8">
        <aside className="h-fit rounded-[2rem] bg-ink p-4 text-white shadow-soft">
          <div className="px-3 py-4">
            <p className="font-serif text-3xl">Bunbun CMS</p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-oat">Demo admin</p>
          </div>
          <nav className="mt-3 grid gap-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-oat transition hover:bg-white/10",
                    pathname === item.href && "bg-white text-ink hover:bg-white"
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 grid gap-2 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={resetState}
              className="rounded-full border border-white/15 px-4 py-3 text-left text-sm font-semibold text-oat transition hover:bg-white/10"
            >
              Reset demo content
            </button>
            <button
              type="button"
              onClick={() => {
                window.localStorage.removeItem("bunbun-admin-auth");
                router.replace("/admin/login");
              }}
              className="flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-oat transition hover:bg-white/10"
            >
              <LogOut className="size-4" />
              Log out
            </button>
          </div>
        </aside>
        <section>{children}</section>
      </div>
    </main>
  );
}

export function AdminPanel({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[2rem] bg-white/70 p-6 shadow-soft md:p-8">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cocoa">CMS Manager</p>
        <h1 className="mt-2 font-serif text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-cocoa">{intro}</p>
      </div>
      {children}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      {children}
    </label>
  );
}

export const inputClass = "w-full rounded-2xl border border-cocoa/15 bg-cream px-4 py-3 text-sm text-ink outline-none focus:border-cocoa";
