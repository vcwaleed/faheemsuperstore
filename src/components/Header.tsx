"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBasket, Store } from "lucide-react";
import { cartCount, useCart } from "@/store/cart";

export default function Header() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const [q, setQ] = useState("");
  const count = cartCount(items);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e7dfce] bg-[#fffdf8]">
      <div
        className="flex items-center justify-center bg-[#0e3b21] px-4 text-center text-[11px] font-semibold tracking-wide text-[#f5c542]"
        style={{ height: 26 }}
      >
        Developed &amp; Designed by Talha Waleed
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span
            className="flex items-center justify-center rounded-xl bg-[#14532d] text-[#f5c542]"
            style={{ width: 40, height: 40 }}
          >
            <Store size={22} />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[18px] font-bold text-[#14532d]">
              Faheem Super Store
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#78716c]">
              Roz ki zaroorat, ek hi jagah
            </span>
          </span>
        </Link>

        <form
          className="ml-2 hidden flex-1 items-center gap-2 rounded-full border border-[#e7dfce] bg-[#faf6ee] px-4 md:flex"
          style={{ height: 42 }}
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/shop?q=${encodeURIComponent(q)}`);
          }}
        >
          <Search size={18} className="shrink-0 text-[#78716c]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search biscuits, nimko, cola…"
            className="w-full bg-transparent text-[14px] text-[#292524] outline-none placeholder:text-[#a8a29e]"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-5 text-[14px] font-semibold text-[#44403c] lg:flex">
          <Link href="/shop" className="hover:text-[#14532d]">Shop</Link>
          <Link href="/shop?category=biscuits-nimko" className="hover:text-[#14532d]">Biscuits &amp; Nimko</Link>
          <Link href="/shop?category=tea-drinks" className="hover:text-[#14532d]">Tea &amp; Drinks</Link>
          <Link href="/shop?category=food-grocery" className="hover:text-[#14532d]">Grocery</Link>
        </nav>

        <Link
          href="/cart"
          className="relative ml-auto flex shrink-0 items-center gap-2 rounded-full bg-[#14532d] px-4 text-[14px] font-bold text-white lg:ml-0"
          style={{ height: 42 }}
        >
          <ShoppingBasket size={19} />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e8a317] px-1 text-[11px] font-bold text-[#292524]">
              {count}
            </span>
          )}
        </Link>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <form
          className="flex items-center gap-2 rounded-full border border-[#e7dfce] bg-[#faf6ee] px-4"
          style={{ height: 42 }}
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/shop?q=${encodeURIComponent(q)}`);
          }}
        >
          <Search size={18} className="shrink-0 text-[#78716c]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search biscuits, nimko, cola…"
            className="w-full bg-transparent text-[14px] text-[#292524] outline-none placeholder:text-[#a8a29e]"
          />
        </form>
      </div>
    </header>
  );
}
