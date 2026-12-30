import Link from "next/link";
import { categories, priceDisclaimer } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#0e3b21] text-[#e7e5e4]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-[20px] font-bold text-white">Faheem Super Store</p>
          <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-[#cbd5c0]">
            Your neighbourhood utility store — biscuits, nimko, tea, cola,
            grocery and home basics, Rs. 30 to Rs. 150.
          </p>
          <p className="mt-3 text-[13px] font-semibold text-[#f5c542]">
            Open daily · 8am – 11pm
          </p>
        </div>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-[#f5c542]">Categories</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?category=${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[13px] font-bold uppercase tracking-wider text-[#f5c542]">Good to know</p>
          <ul className="mt-3 space-y-2 text-[14px] text-[#cbd5c0]">
            <li>Cash on Delivery available</li>
            <li>Free delivery under 1 km, Rs. 10 at 1 km or more. Terms and conditions apply.</li>
            <li>Same-day delivery in the area</li>
            <li>
              <Link href="/cart" className="text-[#e7e5e4] hover:text-white">Your cart</Link>
            </li>
            <li className="text-[12px] leading-relaxed">{priceDisclaimer}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#1c5233]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-1 px-4 py-4 text-[12px] text-[#a7b8a0]">
          <p>Faheem Super Store · v0.5.0</p>
          <p className="font-semibold text-[#cbd5c0]">
            Developed &amp; Designed by Talha Waleed
          </p>
        </div>
      </div>
    </footer>
  );
}
