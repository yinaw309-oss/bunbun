"use client";

import { AdminPanel, AdminShell, Field, inputClass } from "@/components/admin-shell";
import { useCms } from "@/components/cms-provider";

export default function AdminSettingsPage() {
  const { state, saveState } = useCms();
  const brand = state.brand;

  function updateBrand(key: keyof typeof brand, value: string) {
    saveState({ ...state, brand: { ...brand, [key]: value } });
  }

  return (
    <AdminShell>
      <AdminPanel title="Settings" intro="Change the brand layer that makes this template reusable across industries.">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Brand name"><input className={inputClass} value={brand.name} onChange={(event) => updateBrand("name", event.target.value)} /></Field>
          <Field label="Tagline"><input className={inputClass} value={brand.tagline} onChange={(event) => updateBrand("tagline", event.target.value)} /></Field>
          <Field label="Email"><input className={inputClass} value={brand.email} onChange={(event) => updateBrand("email", event.target.value)} /></Field>
          <Field label="Instagram"><input className={inputClass} value={brand.instagram} onChange={(event) => updateBrand("instagram", event.target.value)} /></Field>
          <Field label="TikTok"><input className={inputClass} value={brand.tiktok} onChange={(event) => updateBrand("tiktok", event.target.value)} /></Field>
          <Field label="Newsletter title"><input className={inputClass} value={brand.newsletterTitle} onChange={(event) => updateBrand("newsletterTitle", event.target.value)} /></Field>
          <Field label="Hero title"><textarea className={inputClass} value={brand.heroTitle} onChange={(event) => updateBrand("heroTitle", event.target.value)} /></Field>
          <Field label="Hero copy"><textarea className={inputClass} value={brand.heroCopy} onChange={(event) => updateBrand("heroCopy", event.target.value)} /></Field>
          <div className="md:col-span-2">
            <Field label="Brand description"><textarea className={inputClass} value={brand.description} onChange={(event) => updateBrand("description", event.target.value)} /></Field>
          </div>
        </div>
      </AdminPanel>
    </AdminShell>
  );
}
