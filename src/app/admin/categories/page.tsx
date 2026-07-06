"use client";

import { AdminPanel, AdminShell, Field, inputClass } from "@/components/admin-shell";
import { useCms } from "@/components/cms-provider";
import { slugify } from "@/lib/utils";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminCategoriesPage() {
  const { state, saveState } = useCms();
  const [name, setName] = useState("");

  return (
    <AdminShell>
      <AdminPanel title="Categories" intro="Rename, hide or add category groups that drive the collection page.">
        <div className="grid gap-5">
          <div className="grid gap-3 rounded-[1.5rem] bg-cream p-5 md:grid-cols-[1fr_auto] md:items-end">
            <Field label="New category name">
              <input className={inputClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="Candles, Florals, Treatments..." />
            </Field>
            <button
              onClick={() => {
                if (!name.trim()) return;
                saveState({
                  ...state,
                  categories: [
                    ...state.categories,
                    {
                      id: slugify(name),
                      name,
                      slug: slugify(name),
                      description: "A reusable collection description for this brand category.",
                      accent: "#f2c7c2",
                      hidden: false
                    }
                  ]
                });
                setName("");
              }}
              className="flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
            >
              <Plus className="size-4" />
              Add
            </button>
          </div>
          {state.categories.map((category) => (
            <article key={category.id} className="grid gap-4 rounded-[1.5rem] bg-cream p-5 md:grid-cols-[1fr_auto] md:items-center">
              <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_90px]">
                <input
                  className={inputClass}
                  value={category.name}
                  onChange={(event) =>
                    saveState({
                      ...state,
                      categories: state.categories.map((item) =>
                        item.id === category.id ? { ...item, name: event.target.value, slug: slugify(event.target.value) } : item
                      )
                    })
                  }
                />
                <input
                  className={inputClass}
                  value={category.description}
                  onChange={(event) =>
                    saveState({
                      ...state,
                      categories: state.categories.map((item) =>
                        item.id === category.id ? { ...item, description: event.target.value } : item
                      )
                    })
                  }
                />
                <input
                  type="color"
                  className="h-12 w-full rounded-2xl border border-cocoa/15 bg-cream p-2"
                  value={category.accent}
                  onChange={(event) =>
                    saveState({
                      ...state,
                      categories: state.categories.map((item) =>
                        item.id === category.id ? { ...item, accent: event.target.value } : item
                      )
                    })
                  }
                />
              </div>
              <div className="flex gap-2">
                <button
                  aria-label="Toggle category visibility"
                  onClick={() =>
                    saveState({
                      ...state,
                      categories: state.categories.map((item) =>
                        item.id === category.id ? { ...item, hidden: !item.hidden } : item
                      )
                    })
                  }
                  className="grid size-10 place-items-center rounded-full bg-white"
                >
                  {category.hidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                </button>
                <button
                  aria-label="Delete category"
                  onClick={() => saveState({ ...state, categories: state.categories.filter((item) => item.id !== category.id) })}
                  className="grid size-10 place-items-center rounded-full bg-white text-red-700"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </AdminPanel>
    </AdminShell>
  );
}
