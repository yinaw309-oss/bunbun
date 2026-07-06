import seedState from "@/data/seed-content.json";
import type { CmsState } from "@/lib/types";
import { ProductDetailClient } from "./product-detail-client";

export function generateStaticParams() {
  return (seedState as CmsState).products.map((product) => ({
    slug: product.slug
  }));
}

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProductDetailClient slug={slug} />;
}
