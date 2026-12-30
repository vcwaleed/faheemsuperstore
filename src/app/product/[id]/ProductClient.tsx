"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Minus, Plus, ShoppingBasket } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categoryName, formatRs, priceDisclaimer, products } from "@/data/products";
import { useCart } from "@/store/cart";

// Interactive product view. The server page (page.tsx) owns the SEO
// metadata and structured data and passes the product id in.
export default function ProductClient({ id }: { id: string }) {
  const product = products.find((p) => p.id === id);
  const add = useCart((s) => s.add);
  const [packIdx, setPackIdx] = useState(() =>
    Math.max(0, product?.packs.findIndex((pk) => pk.label === product.pack) ?? 0)
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) notFound();
  const pack = product.packs[packIdx] ?? product.packs[0];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pb-4 pt-5">
      <Link
        href={`/shop?category=${product.category}`}
        className="flex w-fit items-center gap-1.5 text-[13px] font-bold text-[#14532d]"
      >
        <ArrowLeft size={15} /> Back to {categoryName(product.category)}
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[#e7dfce] bg-[#fffdf8]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={`${product.name} (${product.pack}) at Faheem Super Store`}
            width={900}
            height={675}
            style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }}
          />
        </div>

        <div>
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#b45309]">
            {categoryName(product.category)}
          </p>
          <h1 className="mt-1 font-serif text-[28px] font-bold leading-tight text-[#292524]">
            {product.name}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[#57534e]">{product.blurb}</p>

          <p className="mt-5 text-[13px] font-bold text-[#44403c]">Pack size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.packs.map((pk, i) => (
              <button
                key={pk.label}
                onClick={() => setPackIdx(i)}
                className={
                  i === packIdx
                    ? "rounded-full bg-[#14532d] px-4 py-2 text-[13px] font-bold text-white"
                    : "rounded-full border border-[#d6cdb4] bg-[#fffdf8] px-4 py-2 text-[13px] font-semibold text-[#44403c]"
                }
              >
                {pk.label} · {formatRs(pk.price)}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div>
              {product.oldPrice && pack.label === product.pack && (
                <p className="text-[13px] text-[#a8a29e] line-through">
                  {formatRs(product.oldPrice)}
                </p>
              )}
              <p className="text-[26px] font-bold leading-none text-[#14532d]">
                {formatRs(pack.price)}
              </p>
            </div>
            <div
              className="ml-auto flex items-center rounded-full border border-[#d6cdb4] bg-[#fffdf8]"
              style={{ height: 44 }}
            >
              <button
                aria-label="Decrease quantity"
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="flex h-11 w-11 items-center justify-center"
              >
                <Minus size={16} />
              </button>
              <span className="min-w-6 text-center text-[15px] font-bold">{qty}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQty(qty + 1)}
                className="flex h-11 w-11 items-center justify-center"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              add(product, pack.label, pack.price, qty);
              setAdded(true);
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#e8a317] text-[15px] font-bold text-[#292524] active:bg-[#d1940f]"
            style={{ height: 50 }}
          >
            <ShoppingBasket size={19} />
            {added ? "Added to cart ✓" : `Add to Cart · ${formatRs(pack.price * qty)}`}
          </button>
          {added && (
            <Link
              href="/cart"
              className="mt-3 block text-center text-[14px] font-bold text-[#14532d] underline"
            >
              Go to cart
            </Link>
          )}
          <p className="mt-4 text-[13px] text-[#78716c]">
            Cash on Delivery · Free delivery under 1 km, Rs. 10 at 1 km or more. Terms and conditions apply.
          </p>
          <p className="mt-2 text-[12px] text-[#a8a29e]">{priceDisclaimer}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-serif text-[21px] font-bold text-[#292524]">
            More in {categoryName(product.category)}
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
