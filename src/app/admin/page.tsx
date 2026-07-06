"use client";

import { AdminPanel, AdminShell } from "@/components/admin-shell";
import { useCms } from "@/components/cms-provider";
import { visibleProducts } from "@/lib/cms-selectors";
import Link from "next/link";

export default function AdminDashboardPage() {
  const { state } = useCms();
  const products = visibleProducts(state);
  const stats = [
    { label: "Products", value: state.products.length },
    { label: "Visible", value: products.length },
    { label: "Categories", value: state.categories.length },
    { label: "Banners", value: state.banners.length }
  ];

  return (
    <AdminShell>
      <AdminPanel title="Dashboard" intro="Manage the reusable template content and see changes reflected on the public site immediately.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-[1.5rem] bg-cream p-5">
              <p className="text-sm font-semibold text-cocoa">{stat.label}</p>
              <p className="mt-2 font-serif text-4xl">{stat.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Link href="/admin/products" className="rounded-[1.5rem] bg-ink p-6 text-white transition hover:bg-cocoa">
            <p className="font-serif text-3xl">Product manager</p>
            <p className="mt-2 text-sm leading-6 text-oat">Add, edit, hide or delete products using local CMS state.</p>
          </Link>
          <Link href="/" className="rounded-[1.5rem] bg-cream p-6 transition hover:bg-oat/60">
            <p className="font-serif text-3xl">View storefront</p>
            <p className="mt-2 text-sm leading-6 text-cocoa">Open the public Bunbun demo and check the current content.</p>
          </Link>
        </div>
      </AdminPanel>
    </AdminShell>
  );
}
