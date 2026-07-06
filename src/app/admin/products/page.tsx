"use client";

import { AdminPanel, AdminShell, Field, inputClass } from "@/components/admin-shell";
import { useCms } from "@/components/cms-provider";
import { assetPath } from "@/lib/asset-path";
import type { Product } from "@/lib/types";
import { slugify, splitLines } from "@/lib/utils";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

const blankProduct: Product = {
  id: "",
  title: "",
  slug: "",
  categoryId: "animals",
  shortDescription: "",
  description: "",
  features: [],
  material: "Premium PU foam",
  size: "Approx. 10 cm",
  shipping: "Ships from the UK in protective recyclable packaging.",
  priceLabel: "From £12",
  image: "/images/product-cloud-bunny.png",
  gallery: ["/images/product-cloud-bunny.png"],
  bestSeller: false,
  featured: false,
  hidden: false
};

export default function AdminProductsPage() {
  const { state, saveState } = useCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingProduct = useMemo(() => state.products.find((product) => product.id === editingId), [editingId, state.products]);
  const [draft, setDraft] = useState<Product>(blankProduct);

  function beginEdit(product?: Product) {
    if (product) {
      setEditingId(product.id);
      setDraft(product);
      return;
    }
    setEditingId(null);
    setDraft({ ...blankProduct, id: `product-${Date.now()}` });
  }

  function saveProduct() {
    const clean: Product = {
      ...draft,
      id: draft.id || `product-${Date.now()}`,
      slug: draft.slug || slugify(draft.title),
      gallery: draft.gallery.length ? draft.gallery : [draft.image]
    };
    const exists = state.products.some((product) => product.id === clean.id);
    saveState({
      ...state,
      products: exists ? state.products.map((product) => (product.id === clean.id ? clean : product)) : [clean, ...state.products]
    });
    beginEdit();
  }

  function removeProduct(id: string) {
    saveState({ ...state, products: state.products.filter((product) => product.id !== id) });
  }

  function toggleHidden(product: Product) {
    saveState({
      ...state,
      products: state.products.map((item) => (item.id === product.id ? { ...item, hidden: !item.hidden } : item))
    });
  }

  return (
    <AdminShell>
      <AdminPanel title="Products" intro="Add, edit, delete and hide products. The public site reads this same state instantly.">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-3">
            <button onClick={() => beginEdit()} className="flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
              <Plus className="size-4" />
              Add product
            </button>
            {state.products.map((product) => (
              <article key={product.id} className="grid gap-4 rounded-[1.5rem] bg-cream p-4 md:grid-cols-[90px_1fr_auto] md:items-center">
                <img src={assetPath(product.image)} alt={product.title} className="aspect-square rounded-2xl object-cover" />
                <div>
                  <p className="font-serif text-2xl">{product.title}</p>
                  <p className="text-sm leading-6 text-cocoa">{product.shortDescription}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-cocoa">{product.hidden ? "Hidden" : "Visible"}</p>
                </div>
                <div className="flex gap-2">
                  <button aria-label="Edit product" onClick={() => beginEdit(product)} className="grid size-10 place-items-center rounded-full bg-white"><Pencil className="size-4" /></button>
                  <button aria-label="Hide product" onClick={() => toggleHidden(product)} className="grid size-10 place-items-center rounded-full bg-white">{product.hidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</button>
                  <button aria-label="Delete product" onClick={() => removeProduct(product.id)} className="grid size-10 place-items-center rounded-full bg-white text-red-700"><Trash2 className="size-4" /></button>
                </div>
              </article>
            ))}
          </div>

          <div className="h-fit rounded-[1.5rem] bg-cream p-5">
            <h2 className="font-serif text-3xl">{editingProduct ? "Edit product" : "Product form"}</h2>
            <div className="mt-5 grid gap-4">
              <Field label="Title"><input className={inputClass} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value, slug: slugify(event.target.value) })} /></Field>
              <Field label="Category">
                <select className={inputClass} value={draft.categoryId} onChange={(event) => setDraft({ ...draft, categoryId: event.target.value })}>
                  {state.categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </Field>
              <Field label="Short description"><textarea className={inputClass} value={draft.shortDescription} onChange={(event) => setDraft({ ...draft, shortDescription: event.target.value })} /></Field>
              <Field label="Features, one per line"><textarea className={inputClass} value={draft.features.join("\n")} onChange={(event) => setDraft({ ...draft, features: splitLines(event.target.value) })} /></Field>
              <Field label="Price label"><input className={inputClass} value={draft.priceLabel} onChange={(event) => setDraft({ ...draft, priceLabel: event.target.value })} /></Field>
              <div className="flex gap-3">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} /> Featured</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.bestSeller} onChange={(event) => setDraft({ ...draft, bestSeller: event.target.checked })} /> Best seller</label>
              </div>
              <button onClick={saveProduct} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">Save product</button>
            </div>
          </div>
        </div>
      </AdminPanel>
    </AdminShell>
  );
}
