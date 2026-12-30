import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { categories, formatRs, products } from "@/data/products";
import {
  OG_IMAGE,
  breadcrumbJsonLd,
  itemListJsonLd,
  pageMetadata,
} from "@/lib/seo";
import ShopClient from "./ShopClient";

type SearchParams = Promise<{ category?: string; q?: string }>;

const findCategory = (slug?: string) =>
  categories.find((c) => c.slug === slug);

// Per-category SEO: /shop?category=biscuits-nimko gets its own title,
// description and canonical. Search-result URLs (?q=) are noindex so Google
// indexes the clean shop/category pages instead.
export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { category: slug, q } = await searchParams;
  const category = findCategory(slug);

  if (category) {
    const items = products.filter((p) => p.category === category.slug);
    const prices = items.map((p) => p.price);
    const range = `${formatRs(Math.min(...prices))}–${formatRs(Math.max(...prices))}`;
    return pageMetadata({
      title: `${category.name} — Prices ${range}`,
      description: `Buy ${category.name.toLowerCase()} at Faheem Super Store: ${category.note.toLowerCase()}. ${items.length} items from ${range}, free delivery under 1 km, Rs. 10 at 1 km or more, Cash on Delivery, order on WhatsApp.`,
      path: `/shop?category=${category.slug}`,
      keywords: [
        `${category.name.toLowerCase()} price Pakistan`,
        `buy ${category.name.toLowerCase()} online`,
        ...items.slice(0, 4).map((p) => p.name.toLowerCase()),
      ],
      image: category.image,
      imageAlt: `${category.name} at Faheem Super Store`,
      noIndex: Boolean(q),
    });
  }

  return pageMetadata({
    title: "Shop All Items — Biscuits, Nimko, Tea, Cola & Grocery",
    description:
      `Shop all ${products.length} items at Faheem Super Store, Rs. 30 to Rs. 150: biscuit packets Rs. 50, Lay's, nimko, chai patti, cola, grocery, cleaning, household basics and school stationery. Free delivery under 1 km, Cash on Delivery, order on WhatsApp.`,
    path: "/shop",
    keywords: [
      "online kiryana store",
      "grocery prices Pakistan",
      "buy biscuits online Pakistan",
      "nimko price Pakistan",
    ],
    image: OG_IMAGE,
    imageAlt: "Groceries at Faheem Super Store",
    noIndex: Boolean(q),
  });
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { category: slug, q } = await searchParams;
  const category = findCategory(slug);
  const listed = category
    ? products.filter((p) => p.category === category.slug)
    : products;

  return (
    <>
      <JsonLd
        data={itemListJsonLd(
          listed,
          category
            ? `${category.name} at Faheem Super Store`
            : "All items at Faheem Super Store"
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          ...(category
            ? [
                {
                  name: category.name,
                  path: `/shop?category=${category.slug}`,
                },
              ]
            : []),
        ])}
      />
      <ShopClient category={category?.slug ?? ""} initialQuery={q ?? ""} />
    </>
  );
}
