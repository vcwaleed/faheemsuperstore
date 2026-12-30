import catalog from "./products.json";

// The whole catalog lives in products.json so the store owner can edit
// prices (and the pricesUpdated date) without touching code.
// See README: "Editing products and prices".
export type Category = {
  slug: string;
  name: string;
  image: string;
  note: string;
};

export type PackOption = { label: string; price: number };

export type Product = {
  id: string;
  name: string;
  category: string;
  pack: string;
  price: number;
  oldPrice?: number;
  image: string;
  blurb: string;
  packs: PackOption[];
  essential?: boolean;
  popular?: boolean;
};

// Small-store catalog: every item is between Rs. 30 and Rs. 150.
// Every biscuit packet is Rs. 50.
export const pricesUpdated: string = catalog.pricesUpdated;

export const priceDisclaimer = `Prices updated on ${pricesUpdated}. Prices can change — final price will be confirmed on WhatsApp before your order is confirmed.`;

export const categories: Category[] = catalog.categories;

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? "Shop";

export const products: Product[] = catalog.products;

export const formatRs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
