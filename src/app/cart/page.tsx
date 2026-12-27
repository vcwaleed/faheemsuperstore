"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";
import { formatRs } from "@/data/products";
import { cartSubtotal, useCart } from "@/store/cart";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 || subtotal >= 2000 ? 0 : 150;

  if (items.length === 0) {
    return (
      <div className="pb-4 pt-10">
        <div className="mx-auto max-w-md rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-8 text-center">
          <ShoppingBasket size={40} className="mx-auto text-[#d6cdb4]" />
          <h1 className="mt-3 font-serif text-[22px] font-bold">Your cart is empty</h1>
          <p className="mt-1 text-[14px] text-[#78716c]">
            Atta, tea, dishwash — start with whatever you need.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
            style={{ height: 46 }}
          >
            Start shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-4 pt-5">
      <h1 className="font-serif text-[26px] font-bold text-[#292524]">Your Cart</h1>
      <p className="mt-1 text-[13px] text-[#78716c]">
        {delivery === 0
          ? "Your delivery is free."
          : `Add ${formatRs(2000 - subtotal)} more for free delivery.`}
      </p>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_340px]">
        <ul className="divide-y divide-[#efe8d8] rounded-2xl border border-[#e7dfce] bg-[#fffdf8]">
          {items.map((item) => (
            <li key={item.key} className="flex gap-3 p-3 sm:p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.name}
                width={200}
                height={150}
                className="rounded-xl"
                style={{ width: 72, height: 72, objectFit: "cover", flexShrink: 0 }}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold leading-snug">{item.name}</p>
                <p className="text-[12px] text-[#78716c]">
                  {item.pack} · {formatRs(item.price)} each
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <div
                    className="flex items-center rounded-full border border-[#d6cdb4]"
                    style={{ height: 34 }}
                  >
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => setQty(item.key, item.qty - 1)}
                      className="flex h-[34px] w-9 items-center justify-center"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-5 text-center text-[14px] font-bold">{item.qty}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => setQty(item.key, item.qty + 1)}
                      className="flex h-[34px] w-9 items-center justify-center"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => remove(item.key)}
                    className="flex items-center gap-1 text-[13px] font-semibold text-[#b42318]"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
              <p className="shrink-0 text-[15px] font-bold text-[#14532d]">
                {formatRs(item.price * item.qty)}
              </p>
            </li>
          ))}
        </ul>

        <aside className="rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5">
          <h2 className="font-serif text-[18px] font-bold">Order Summary</h2>
          <dl className="mt-4 space-y-2.5 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Subtotal</dt>
              <dd className="font-semibold">{formatRs(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Delivery</dt>
              <dd className="font-semibold">
                {delivery === 0 ? "Free" : formatRs(delivery)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-[#efe8d8] pt-3 text-[16px]">
              <dt className="font-bold">Total</dt>
              <dd className="font-bold text-[#14532d]">{formatRs(subtotal + delivery)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[12px] leading-relaxed text-[#78716c]">
            Delivery Rs. 150 in the area, free on orders over Rs. 2,000.
            Pay cash when your order arrives.
          </p>
          <Link
            href="/checkout"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#e8a317] text-[15px] font-bold text-[#292524]"
            style={{ height: 50 }}
          >
            Checkout <ArrowRight size={17} />
          </Link>
          <Link
            href="/shop"
            className="mt-3 block text-center text-[14px] font-bold text-[#14532d] underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
