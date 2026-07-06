"use client";

import { useCms } from "@/components/cms-provider";
import { PageTransition } from "@/components/page-transition";
import { ProductCard } from "@/components/product-card";
import { ButtonLink, EmptyState, LoadingSkeleton, Section } from "@/components/ui";
import { assetPath } from "@/lib/asset-path";
import { visibleCategories, visibleProducts } from "@/lib/cms-selectors";
import Link from "next/link";

export default function HomePage() {
  const { state, isHydrated } = useCms();
  const banner = state.banners.find((item) => item.active) ?? state.banners[0];
  const categories = visibleCategories(state);
  const products = visibleProducts(state);
  const featured = products.filter((product) => product.featured).slice(0, 3);
  const bestSellers = products.filter((product) => product.bestSeller).slice(0, 3);

  return (
    <PageTransition>
      <section className="soft-focus overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-10 px-5 py-10 md:grid-cols-[0.95fr_1.05fr] md:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-cocoa">{banner.eyebrow}</p>
            <h1 className="font-serif text-5xl leading-[0.95] md:text-7xl">{state.brand.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cocoa">{state.brand.heroCopy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={banner.ctaHref}>{banner.ctaLabel}</ButtonLink>
              <ButtonLink href="/admin" variant="ghost">Open CMS demo</ButtonLink>
            </div>
          </div>
          <div className="relative">
            <img
              src={assetPath(banner.image)}
              alt={banner.title}
              className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-soft md:aspect-[5/4]"
            />
            <div className="absolute bottom-5 left-5 max-w-xs rounded-[1.5rem] bg-white/80 p-5 shadow-soft backdrop-blur">
              <p className="text-sm font-semibold">{banner.title}</p>
              <p className="mt-2 text-xs leading-5 text-cocoa">{banner.body}</p>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Featured collection"
        title="Designed for little comfort rituals."
        intro="A reusable product showcase pattern for toys today, and candles, cafés, florists or beauty brands tomorrow."
      >
        {!isHydrated ? (
          <LoadingSkeleton />
        ) : featured.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={categories.find((category) => category.id === product.categoryId)}
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No featured products yet" body="Use the admin product manager to mark products as featured." />
        )}
      </Section>

      <Section eyebrow="Best sellers" title="Soft favourites with a premium shelf presence.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              category={categories.find((category) => category.id === product.categoryId)}
            />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Shop by category"
        title="Collections that can be renamed for any future brand."
        intro="The structure is deliberately CMS-friendly: category cards, product grids and detail pages all read from the same content model."
      >
        <div className="grid gap-5 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/collections#${category.slug}`}
              className="rounded-[2rem] border border-cocoa/10 bg-white/65 p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white"
            >
              <span className="mb-8 block size-12 rounded-full" style={{ backgroundColor: category.accent }} />
              <h3 className="font-serif text-2xl">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-cocoa">{category.description}</p>
            </Link>
          ))}
        </div>
      </Section>

      <section className="bg-[#fffaf4]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
          <img src={assetPath("/images/story-lifestyle.png")} alt="Bunbun lifestyle story" className="h-full min-h-96 rounded-[2.5rem] object-cover shadow-soft" />
          <div className="self-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cocoa">Brand story</p>
            <h2 className="font-serif text-4xl leading-tight md:text-6xl">A calm, cosy, joyful way to present small products.</h2>
            <p className="mt-6 text-lg leading-8 text-cocoa">
              Bunbun is built around softness, quality and playful restraint. The template turns product browsing into a lifestyle experience with editorial spacing, warm copy and controlled CMS sections.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">Read philosophy</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Customer reviews" title="Social proof that stays calm and brand-led.">
        <div className="grid gap-5 md:grid-cols-3">
          {state.reviews.map((review) => (
            <article key={review.id} className="rounded-[2rem] border border-cocoa/10 bg-white/65 p-6 shadow-soft">
              <p className="text-lg leading-8 text-ink">"{review.quote}"</p>
              <p className="mt-6 text-sm font-semibold">{review.name}</p>
              <p className="text-sm text-cocoa">{review.location}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        <div className="rounded-[2.5rem] bg-ink px-6 py-12 text-white shadow-soft md:px-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-oat">Newsletter</p>
              <h2 className="mt-4 font-serif text-4xl">{state.brand.newsletterTitle}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-oat">{state.brand.newsletterCopy}</p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input className="min-h-12 rounded-full border border-white/15 bg-white/10 px-5 text-white outline-none placeholder:text-white/55" placeholder="Email address" />
              <button type="button" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-oat">Join</button>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
