"use client";

import { useCms } from "@/components/cms-provider";
import { PageTransition } from "@/components/page-transition";
import { ProductCard } from "@/components/product-card";
import { EmptyState, Section } from "@/components/ui";
import { visibleCategories, visibleProducts } from "@/lib/cms-selectors";

export default function CollectionsPage() {
  const { state } = useCms();
  const categories = visibleCategories(state);
  const products = visibleProducts(state);

  return (
    <PageTransition>
      <Section
        eyebrow="Collections"
        title="A category-led showcase for any premium small brand."
        intro="Each collection reads from CMS state, so a future pet, candle, coffee or beauty brand can reuse the same page structure."
      >
        <div className="grid gap-12">
          {categories.map((category) => {
            const categoryProducts = products.filter((product) => product.categoryId === category.id);
            return (
              <section key={category.id} id={category.slug} className="scroll-mt-28">
                <div className="mb-5 flex flex-col justify-between gap-3 rounded-[2rem] bg-white/55 p-6 md:flex-row md:items-end">
                  <div>
                    <span className="mb-4 block size-10 rounded-full" style={{ backgroundColor: category.accent }} />
                    <h2 className="font-serif text-3xl">{category.name}</h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-cocoa">{category.description}</p>
                  </div>
                  <p className="text-sm font-semibold text-cocoa">{categoryProducts.length} products</p>
                </div>
                {categoryProducts.length ? (
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryProducts.map((product) => (
                      <ProductCard key={product.id} product={product} category={category} />
                    ))}
                  </div>
                ) : (
                  <EmptyState title="No visible products" body="Add products or unhide existing products in the admin dashboard." />
                )}
              </section>
            );
          })}
        </div>
      </Section>
    </PageTransition>
  );
}
