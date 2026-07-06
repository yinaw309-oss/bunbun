"use client";

import { useCms } from "@/components/cms-provider";
import { PageTransition } from "@/components/page-transition";
import { Section } from "@/components/ui";
import { assetPath } from "@/lib/asset-path";

const principles = [
  "Comfort should feel considered, not cluttered.",
  "Playful products can still live inside a premium visual system.",
  "Whitespace, texture and gentle copy make small products feel desirable.",
  "The same framework should flex across toys, pets, cafés, beauty and lifestyle brands."
];

export default function AboutPage() {
  const { state } = useCms();

  return (
    <PageTransition>
      <Section
        eyebrow="About the template"
        title="A brand philosophy page, built for adaptation."
        intro={state.brand.description}
      >
        <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr]">
          <img src={assetPath("/images/story-lifestyle.png")} alt="Bunbun lifestyle" className="h-full min-h-96 rounded-[2.5rem] object-cover shadow-soft" />
          <div className="rounded-[2.5rem] bg-white/65 p-8 shadow-soft md:p-10">
            <h2 className="font-serif text-4xl">Small moments of comfort can brighten everyday life.</h2>
            <p className="mt-5 text-lg leading-8 text-cocoa">
              Bunbun is the first demo brand for this reusable AI Brand Website Template. The design philosophy is simple: take small tactile products seriously, give them room to breathe, and present them through a calm lifestyle lens.
            </p>
            <div className="mt-8 grid gap-4">
              {principles.map((principle) => (
                <p key={principle} className="rounded-2xl bg-cream px-5 py-4 text-sm font-medium text-cocoa">
                  {principle}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
