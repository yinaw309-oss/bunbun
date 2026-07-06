"use client";

import { PageTransition } from "@/components/page-transition";
import { LockKeyhole, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@bunbun.studio");
  const [password, setPassword] = useState("bunbun-demo");
  const [error, setError] = useState("");

  return (
    <PageTransition>
      <main className="soft-focus grid min-h-screen place-items-center px-5 py-10">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (email === "demo@bunbun.studio" && password === "bunbun-demo") {
              window.localStorage.setItem("bunbun-admin-auth", "true");
              router.push("/admin");
              return;
            }
            setError("Use demo@bunbun.studio and bunbun-demo for this portfolio CMS.");
          }}
          className="w-full max-w-md rounded-[2.5rem] bg-white/75 p-8 shadow-soft backdrop-blur"
        >
          <span className="grid size-12 place-items-center rounded-full bg-cream">
            <Sparkles className="size-5 text-cocoa" />
          </span>
          <h1 className="mt-6 font-serif text-4xl">Admin login</h1>
          <p className="mt-3 text-sm leading-6 text-cocoa">
            Demo credentials are prefilled. This is portfolio authentication, not production security.
          </p>
          <div className="mt-6 grid gap-4">
            <input value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-2xl border border-cocoa/15 bg-cream px-5 py-4 outline-none" />
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" className="rounded-2xl border border-cocoa/15 bg-cream px-5 py-4 outline-none" />
            {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
            <button className="flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-cocoa">
              <LockKeyhole className="size-4" />
              Enter dashboard
            </button>
          </div>
        </form>
      </main>
    </PageTransition>
  );
}
