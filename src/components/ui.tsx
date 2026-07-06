import { cn } from "@/lib/utils";
import Link from "next/link";

export function Section({
  eyebrow,
  title,
  intro,
  children,
  className
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto w-full max-w-7xl px-5 py-14 md:px-8 md:py-20", className)}>
      <div className="mb-8 max-w-3xl">
        {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cocoa">{eyebrow}</p> : null}
        <h2 className="font-serif text-3xl leading-tight md:text-5xl">{title}</h2>
        {intro ? <p className="mt-4 text-base leading-7 text-cocoa md:text-lg">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-ink text-white shadow-soft hover:bg-cocoa"
          : "border border-cocoa/25 bg-white/55 text-ink hover:bg-white"
      )}
    >
      {children}
    </Link>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[2rem] border border-cocoa/10 bg-white/55 p-8 text-center shadow-soft">
      <h3 className="font-serif text-2xl">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-cocoa">{body}</p>
    </div>
  );
}

export function LoadingSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="rounded-[2rem] border border-cocoa/10 bg-white/50 p-4">
          <div className="skeleton aspect-[4/3] rounded-[1.5rem]" />
          <div className="skeleton mt-5 h-5 w-2/3 rounded-full" />
          <div className="skeleton mt-3 h-4 w-full rounded-full" />
        </div>
      ))}
    </div>
  );
}
