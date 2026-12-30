import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { categoryName, formatRs, products } from "@/data/products";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import ProductClient from "./ProductClient";

type Params = Promise<{ id: string }>;

// Pre-render every product page at build time so Google gets full HTML
// (title, price, structured data) without waiting for JavaScript.
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) {
    return pageMetadata({
      title: "Item not found",
      description: "This item is not available at Faheem Super Store.",
      path: `/product/${id}`,
      noIndex: true,
    });
  }
  return pageMetadata({
    title: `${product.name} (${product.pack}) — ${formatRs(product.price)}`,
    description: `${product.blurb} Buy ${product.name} (${product.pack}) for ${formatRs(product.price)} at Faheem Super Store. Free delivery under 1 km, Rs. 10 at 1 km or more, Cash on Delivery, order on WhatsApp.`,
    path: `/product/${product.id}`,
    keywords: [
      `${product.name.toLowerCase()} price Pakistan`,
      `buy ${product.name.toLowerCase()} online`,
      categoryName(product.category).toLowerCase(),
    ],
    image: product.image,
    imageAlt: `${product.name} (${product.pack}) at Faheem Super Store`,
  });
}

export default async function ProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          {
            name: categoryName(product.category),
            path: `/shop?category=${product.category}`,
          },
          { name: product.name, path: `/product/${product.id}` },
        ])}
      />
      <ProductClient id={product.id} />
    </>
  );
}
