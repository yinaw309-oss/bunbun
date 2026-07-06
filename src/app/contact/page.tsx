"use client";

import { useCms } from "@/components/cms-provider";
import { PageTransition } from "@/components/page-transition";
import { Section } from "@/components/ui";
import { Instagram, Mail, Music2 } from "lucide-react";

export default function ContactPage() {
  const { state } = useCms();

  return (
    <PageTransition>
      <Section
        eyebrow="Contact"
        title="A calm enquiry page for portfolio demos and future clients."
        intro="This form is front-end only in the demo. It shows the interaction pattern without adding checkout or backend complexity."
      >
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <form className="grid gap-4 rounded-[2.5rem] bg-white/70 p-6 shadow-soft md:p-8">
            <input className="rounded-2xl border border-cocoa/15 bg-cream px-5 py-4 outline-none focus:border-cocoa" placeholder="Name" />
            <input className="rounded-2xl border border-cocoa/15 bg-cream px-5 py-4 outline-none focus:border-cocoa" placeholder="Email" />
            <textarea className="min-h-44 rounded-2xl border border-cocoa/15 bg-cream px-5 py-4 outline-none focus:border-cocoa" placeholder="Tell us what you are looking for" />
            <button type="button" className="rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-cocoa">
              Send demo enquiry
            </button>
          </form>
          <aside className="rounded-[2.5rem] bg-ink p-8 text-white shadow-soft">
            <h2 className="font-serif text-4xl">Contact details</h2>
            <div className="mt-8 grid gap-4 text-sm text-oat">
              <p className="flex items-center gap-3"><Mail className="size-5" /> {state.brand.email}</p>
              <p className="flex items-center gap-3"><Instagram className="size-5" /> {state.brand.instagram}</p>
              <p className="flex items-center gap-3"><Music2 className="size-5" /> {state.brand.tiktok}</p>
            </div>
          </aside>
        </div>
      </Section>
    </PageTransition>
  );
}
