"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CheckCircle2 } from "lucide-react";
import { formatRs } from "@/data/products";
import { cartSubtotal, useCart } from "@/store/cart";

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [placed, setPlaced] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 || subtotal >= 2000 ? 0 : 150;

  if (placed) {
    return (
      <div className="pb-4 pt-10">
        <div className="mx-auto max-w-md rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-8 text-center">
          <CheckCircle2 size={48} className="mx-auto text-[#14532d]" />
          <h1 className="mt-3 font-serif text-[24px] font-bold">Order placed!</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#57534e]">
            Thank you! Your order <strong>{placed}</strong> is confirmed.
            Please keep <strong>{formatRs(total)}</strong> ready — cash on delivery.
          </p>
          <p className="mt-2 text-[13px] text-[#78716c]">
            We will call you shortly to confirm before dispatch.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
            style={{ height: 46 }}
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pb-4 pt-10 text-center">
        <h1 className="font-serif text-[24px] font-bold">Your cart is empty</h1>
        <p className="mt-2 text-[14px] text-[#78716c]">Add a few items first, then check out.</p>
        <Link
          href="/shop"
          className="mt-5 inline-flex items-center rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
          style={{ height: 46 }}
        >
          Go to shop
        </Link>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-[#d6cdb4] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#14532d]";

  return (
    <div className="pb-4 pt-5">
      <h1 className="font-serif text-[26px] font-bold text-[#292524]">Checkout</h1>
      <p className="mt-1 text-[13px] text-[#78716c]">Just your name, number and address — leave the rest to us.</p>

      <form
        className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_340px]"
        onSubmit={(e) => {
          e.preventDefault();
          setTotal(subtotal + delivery);
          setPlaced(`FSS-${Math.floor(1000 + Math.random() * 9000)}`);
          clear();
        }}
      >
        <div className="space-y-4 rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[13px] font-bold">Your name</label>
            <input id="name" required placeholder="e.g. Ahmed Raza" className={inputCls} />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-[13px] font-bold">Mobile number</label>
            <input
              id="phone"
              required
              type="tel"
              inputMode="tel"
              placeholder="03xx-xxxxxxx"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="address" className="mb-1.5 block text-[13px] font-bold">Delivery address</label>
            <textarea
              id="address"
              required
              rows={3}
              placeholder="House, street, area — add a nearby landmark if it helps"
              className={inputCls}
            />
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#14532d] bg-[#f0f7ee] p-4">
            <Banknote size={24} className="shrink-0 text-[#14532d]" />
            <div>
              <p className="text-[14px] font-bold">Cash on Delivery</p>
              <p className="text-[13px] text-[#57534e]">Pay in cash when your order arrives at your door.</p>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5">
          <h2 className="font-serif text-[18px] font-bold">Your Order</h2>
          <ul className="mt-3 space-y-2 text-[13px]">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3">
                <span className="text-[#44403c]">
                  {i.name} <span className="text-[#a8a29e]">({i.pack}) × {i.qty}</span>
                </span>
                <span className="shrink-0 font-semibold">{formatRs(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-[#efe8d8] pt-3 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Subtotal</dt>
              <dd className="font-semibold">{formatRs(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Delivery</dt>
              <dd className="font-semibold">{delivery === 0 ? "Free" : formatRs(delivery)}</dd>
            </div>
            <div className="flex justify-between text-[16px]">
              <dt className="font-bold">Total to pay</dt>
              <dd className="font-bold text-[#14532d]">{formatRs(subtotal + delivery)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-[#e8a317] text-[15px] font-bold text-[#292524] active:bg-[#d1940f]"
            style={{ height: 50 }}
          >
            Place Order
          </button>
        </aside>
      </form>
    </div>
  );
}
