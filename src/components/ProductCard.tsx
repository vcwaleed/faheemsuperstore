"use client";

import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { formatRs, type Product } from "@/data/products";
import { useCart } from "@/store/cart";

export default function ProductCard({ product }: { product: Product }) {
  const items = useCart((s) => s.items);
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  const key = `${product.id}__${product.pack}`;
  const inCart = items.find((i) => i.key === key);
  const off = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e7dfce] bg-[#fffdf8]">
      <Link href={`/product/${product.id}`} className="relative block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={`${product.name} (${product.pack})`}
          width={600}
          height={450}
          loading="lazy"
          style={{ width: "100%", height: 132, objectFit: "cover", display: "block" }}
        />
        {off > 0 && (
          <span className="absolute left-2 top-2 rounded-md bg-[#b42318] px-1.5 py-0.5 text-[11px] font-bold text-white">
            {off}% OFF
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <Link href={`/product/${product.id}`} className="text-[14px] font-semibold leading-snug text-[#292524]">
          {product.name}
        </Link>
        <p className="text-[12px] text-[#78716c]">{product.pack}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            {product.oldPrice && (
              <p className="text-[11px] leading-none text-[#a8a29e] line-through">
                {formatRs(product.oldPrice)}
              </p>
            )}
            <p className="whitespace-nowrap text-[15px] font-bold leading-tight text-[#14532d]">
              {formatRs(product.price)}
            </p>
          </div>
          {inCart ? (
            <div
              className="flex items-center rounded-full bg-[#14532d] text-white"
              style={{ height: 32 }}
            >
              <button
                aria-label="Decrease quantity"
                onClick={() => setQty(key, inCart.qty - 1)}
                className="flex h-8 w-8 items-center justify-center"
              >
                <Minus size={15} />
              </button>
              <span className="min-w-5 text-center text-[13px] font-bold">{inCart.qty}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQty(key, inCart.qty + 1)}
                className="flex h-8 w-8 items-center justify-center"
              >
                <Plus size={15} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => add(product, product.pack, product.price)}
              className="rounded-full bg-[#e8a317] px-4 text-[13px] font-bold text-[#292524] active:bg-[#d1940f]"
              style={{ height: 32 }}
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
