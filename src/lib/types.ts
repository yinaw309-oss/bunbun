export type BrandSettings = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  instagram: string;
  tiktok: string;
  heroTitle: string;
  heroCopy: string;
  newsletterTitle: string;
  newsletterCopy: string;
};

export type Banner = {
  id: string;
  title: string;
  eyebrow: string;
  body: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
};

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  accent: string;
  hidden: boolean;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  features: string[];
  material: string;
  size: string;
  shipping: string;
  priceLabel: string;
  image: string;
  gallery: string[];
  bestSeller: boolean;
  featured: boolean;
  hidden: boolean;
};

export type Review = {
  id: string;
  name: string;
  quote: string;
  location: string;
};

export type CmsState = {
  brand: BrandSettings;
  banners: Banner[];
  categories: ProductCategory[];
  products: Product[];
  reviews: Review[];
};

export type CmsAdapter = {
  getState: () => CmsState;
  saveState: (nextState: CmsState) => CmsState;
  resetState: () => CmsState;
};
