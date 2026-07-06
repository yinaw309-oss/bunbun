"use client";

import type { Product, ProductCategory } from "@/lib/types";
import { assetPath } from "@/lib/asset-path";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ProductCard({
  product,
  category
}: {
  product: Product;
  category?: ProductCategory;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-[2rem] border border-cocoa/10 bg-white/70 p-4 shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-white"
    >
      <div className="overflow-hidden rounded-[1.5rem] bg-cream">
        <img
          src={assetPath(product.image)}
          alt={product.title}
          className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cocoa">
            {category?.name ?? "Bunbun"}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight">{product.title}</h3>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-cocoa transition group-hover:bg-ink group-hover:text-white">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-cocoa">{product.shortDescription}</p>
      <p className="mt-4 text-sm font-semibold text-ink">{product.priceLabel}</p>
    </Link>
  );
}
