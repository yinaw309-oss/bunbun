"use client";

import { useCms } from "@/components/cms-provider";
import { PageTransition } from "@/components/page-transition";
import { ProductCard } from "@/components/product-card";
import { ButtonLink, EmptyState, Section } from "@/components/ui";
import { assetPath } from "@/lib/asset-path";
import { visibleProducts } from "@/lib/cms-selectors";
import { Check } from "lucide-react";

export function ProductDetailClient({ slug }: { slug: string }) {
  const { state } = useCms();
  const products = visibleProducts(state);
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <PageTransition>
        <Section title="Product not available" intro="This product may be hidden in the CMS or the link may have changed.">
          <EmptyState title="No product found" body="Return to collections or use the admin product manager to restore the item." />
        </Section>
      </PageTransition>
    );
  }

  const category = state.categories.find((item) => item.id === product.categoryId);
  const related = products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 3);

  return (
    <PageTransition>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.05fr_0.95fr] md:px-8 md:py-20">
        <div className="grid gap-4">
          <img src={assetPath(product.gallery[0] ?? product.image)} alt={product.title} className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-soft" />
          <div className="grid grid-cols-2 gap-4">
            {(product.gallery.length ? product.gallery : [product.image]).slice(0, 2).map((image) => (
              <img key={image} src={assetPath(image)} alt={product.title} className="aspect-[4/3] rounded-[1.75rem] object-cover" />
            ))}
          </div>
        </div>
        <div className="self-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cocoa">{category?.name ?? "Bunbun"}</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">{product.title}</h1>
          <p className="mt-5 text-lg leading-8 text-cocoa">{product.description}</p>
          <p className="mt-6 text-xl font-semibold">{product.priceLabel}</p>
          <div className="mt-8 grid gap-3">
            {product.features.map((feature) => (
              <p key={feature} className="flex items-center gap-3 rounded-full bg-white/65 px-4 py-3 text-sm text-cocoa">
                <Check className="size-4 text-ink" />
                {feature}
              </p>
            ))}
          </div>
          <dl className="mt-8 grid gap-4 rounded-[2rem] border border-cocoa/10 bg-white/65 p-6 text-sm">
            <div>
              <dt className="font-semibold text-ink">Material</dt>
              <dd className="mt-1 text-cocoa">{product.material}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Size</dt>
              <dd className="mt-1 text-cocoa">{product.size}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Shipping</dt>
              <dd className="mt-1 text-cocoa">{product.shipping}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <ButtonLink href="/contact">Ask about this product</ButtonLink>
          </div>
        </div>
      </section>

      <Section eyebrow="Related products" title="More softness from the same collection.">
        {related.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} category={category} />
            ))}
          </div>
        ) : (
          <EmptyState title="No related products yet" body="Add more visible products in this category to populate this section." />
        )}
      </Section>
    </PageTransition>
  );
}
