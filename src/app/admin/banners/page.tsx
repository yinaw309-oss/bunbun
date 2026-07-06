"use client";

import { AdminPanel, AdminShell, Field, inputClass } from "@/components/admin-shell";
import { useCms } from "@/components/cms-provider";
import { assetPath } from "@/lib/asset-path";
import type { Banner } from "@/lib/types";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const blankBanner: Banner = {
  id: "",
  title: "",
  eyebrow: "New edit",
  body: "",
  image: "/images/hero-bunbun.png",
  ctaLabel: "Explore",
  ctaHref: "/collections",
  active: false
};

export default function AdminBannersPage() {
  const { state, saveState } = useCms();
  const [draft, setDraft] = useState<Banner>({ ...blankBanner, id: `banner-${Date.now()}` });

  function saveBanner() {
    if (!draft.title.trim()) return;
    saveState({ ...state, banners: [...state.banners, { ...draft, id: draft.id || `banner-${Date.now()}` }] });
    setDraft({ ...blankBanner, id: `banner-${Date.now()}` });
  }

  return (
    <AdminShell>
      <AdminPanel title="Banner Manager" intro="Choose the active hero banner and prepare alternate campaign messages.">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="grid gap-4">
            {state.banners.map((banner) => (
              <article key={banner.id} className="grid gap-4 rounded-[1.5rem] bg-cream p-4 md:grid-cols-[120px_1fr_auto] md:items-center">
                <img src={assetPath(banner.image)} alt={banner.title} className="aspect-[4/3] rounded-2xl object-cover" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cocoa">{banner.eyebrow}</p>
                  <input
                    className={`${inputClass} mt-2`}
                    value={banner.title}
                    onChange={(event) =>
                      saveState({
                        ...state,
                        banners: state.banners.map((item) => (item.id === banner.id ? { ...item, title: event.target.value } : item))
                      })
                    }
                  />
                  <textarea
                    className={`${inputClass} mt-2`}
                    value={banner.body}
                    onChange={(event) =>
                      saveState({
                        ...state,
                        banners: state.banners.map((item) => (item.id === banner.id ? { ...item, body: event.target.value } : item))
                      })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <button
                    onClick={() =>
                      saveState({
                        ...state,
                        banners: state.banners.map((item) => ({ ...item, active: item.id === banner.id }))
                      })
                    }
                    className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
                  >
                    {banner.active ? "Active" : "Make active"}
                  </button>
                  <button
                    aria-label="Delete banner"
                    onClick={() => saveState({ ...state, banners: state.banners.filter((item) => item.id !== banner.id) })}
                    className="grid size-10 place-items-center rounded-full bg-white text-red-700"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="h-fit rounded-[1.5rem] bg-cream p-5">
            <h2 className="font-serif text-3xl">Add banner</h2>
            <div className="mt-5 grid gap-4">
              <Field label="Eyebrow"><input className={inputClass} value={draft.eyebrow} onChange={(event) => setDraft({ ...draft, eyebrow: event.target.value })} /></Field>
              <Field label="Title"><input className={inputClass} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></Field>
              <Field label="Body"><textarea className={inputClass} value={draft.body} onChange={(event) => setDraft({ ...draft, body: event.target.value })} /></Field>
              <Field label="Image path"><input className={inputClass} value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} /></Field>
              <button onClick={saveBanner} className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
                <Plus className="size-4" />
                Save banner
              </button>
            </div>
          </div>
        </div>
      </AdminPanel>
    </AdminShell>
  );
}
