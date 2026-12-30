"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBasket } from "lucide-react";
import { formatRs } from "@/data/products";
import { cartCount, cartSubtotal, useCart } from "@/store/cart";

// Floating cart bar: appears as soon as something is in the cart, on every
// page except cart/checkout (where the customer is already there).
export default function FloatingCart() {
  const pathname = usePathname();
  const items = useCart((s) => s.items);
  const count = cartCount(items);

  if (count === 0 || pathname === "/cart" || pathname === "/checkout") {
    return null;
  }

  return (
    <>
      {/* Spacer so the bar never covers the footer at the end of the page. */}
      <div aria-hidden style={{ height: 84 }} />
      <div
        className="fixed inset-x-4 z-40 mx-auto max-w-md"
        style={{ bottom: "max(16px, env(safe-area-inset-bottom))" }}
      >
        <Link
          href="/cart"
          className="flex items-center gap-3 rounded-full bg-[#14532d] py-2 pl-5 pr-2 text-white shadow-lg shadow-black/25"
          style={{ height: 56 }}
        >
          <ShoppingBasket size={20} className="shrink-0 text-[#f5c542]" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[14px] font-bold">
              {count} item{count === 1 ? "" : "s"} in cart
            </span>
            <span className="block text-[12px] text-[#cbd5c0]">
              Total {formatRs(cartSubtotal(items))}
            </span>
          </span>
          <span className="flex shrink-0 items-center rounded-full bg-[#e8a317] px-5 text-[14px] font-bold text-[#292524]" style={{ height: 40 }}>
            View Cart
          </span>
        </Link>
      </div>
    </>
  );
}
