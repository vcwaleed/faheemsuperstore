import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Banknote, Clock3, Truck } from "lucide-react";
import CategoryCapsules from "@/components/CategoryCapsules";
import JsonLd from "@/components/JsonLd";
import ProductCard from "@/components/ProductCard";
import { categories, products } from "@/data/products";
import { SITE_DESCRIPTION, itemListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Faheem Super Store — Kiryana, Biscuits, Nimko, Tea & Grocery",
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: [
    "grocery home delivery Pakistan",
    "biscuit packet 50 rupees",
    "nimko packet price",
    "chai patti price Pakistan",
    "cola 345ml price",
  ],
});

export default function HomePage() {
  const essentials = products.filter((p) => p.essential).slice(0, 4);
  const popular = products.filter((p) => p.popular).slice(0, 8);

  return (
    <div className="pb-4">
      <JsonLd data={itemListJsonLd(popular, "Popular items at Faheem Super Store")} />
      {/* Small banner */}
      <section
        className="mt-4 flex h-[176px] overflow-hidden rounded-2xl bg-[#14532d] sm:h-[208px]"
      >
        <div className="flex flex-1 flex-col justify-center gap-2 p-5 sm:p-7">
          <span className="w-fit rounded-md bg-[#e8a317] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#292524]">
            Free delivery under 1 km
          </span>
          <h1 className="font-serif text-[24px] font-bold leading-tight text-white sm:text-[32px]">
            Everything your home needs,
            <br />
            from one store.
          </h1>
          <p className="hidden text-[14px] text-[#cbd5c0] sm:block">
            Biscuits, nimko, tea, cola and home basics — Rs. 30 to Rs. 150.
          </p>
          <Link
            href="/shop"
            className="mt-1 flex w-fit items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-bold text-[#14532d]"
            style={{ height: 36 }}
          >
            Shop now <ArrowRight size={15} />
          </Link>
          <p className="text-[10px] font-medium text-[#cbd5c0]">
            Rs. 10 delivery at 1 km or more. Terms and conditions apply.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop"
          alt="Fresh groceries at Faheem Super Store"
          width={900}
          height={600}
          className="hidden sm:block"
          style={{ width: "38%", height: "100%", objectFit: "cover" }}
        />
      </section>

      {/* Category capsules */}
      <div className="mt-5">
        <CategoryCapsules />
      </div>

      {/* Daily essentials */}
      <section className="mt-7">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-[21px] font-bold text-[#292524]">Daily Essentials</h2>
            <p className="text-[13px] text-[#78716c]">What every home needs, every day</p>
          </div>
          <Link href="/shop" className="flex items-center gap-1 text-[13px] font-bold text-[#14532d]">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {essentials.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mt-9">
        <h2 className="mb-3 font-serif text-[21px] font-bold text-[#292524]">Shop by Category</h2>
        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              className="overflow-hidden rounded-2xl border border-[#e7dfce] bg-[#fffdf8]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt={`${c.name} at Faheem Super Store`}
                width={400}
                height={300}
                loading="lazy"
                style={{ width: "100%", height: 76, objectFit: "cover", display: "block" }}
              />
              <span className="block px-2.5 py-2.5">
                <span className="block text-[13px] font-bold leading-tight text-[#292524]">
                  {c.name}
                </span>
                <span className="mt-0.5 hidden text-[11px] leading-tight text-[#78716c] md:block">
                  {c.note}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular */}
      <section className="mt-9">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-[21px] font-bold text-[#292524]">Popular This Week</h2>
            <p className="text-[13px] text-[#78716c]">What the neighbourhood is buying most</p>
          </div>
          <Link href="/shop" className="flex items-center gap-1 text-[13px] font-bold text-[#14532d]">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="mt-9 grid gap-3 rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5 sm:grid-cols-3">
        <div className="flex items-start gap-3">
          <Banknote size={22} className="mt-0.5 shrink-0 text-[#14532d]" />
          <div>
            <p className="text-[14px] font-bold">Cash on Delivery</p>
            <p className="text-[13px] text-[#78716c]">Pay when your order reaches home.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Truck size={22} className="mt-0.5 shrink-0 text-[#14532d]" />
          <div>
            <p className="text-[14px] font-bold">Same-Day Delivery</p>
            <p className="text-[13px] text-[#78716c]">Free under 1 km, Rs. 10 at 1 km or more. Terms and conditions apply.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock3 size={22} className="mt-0.5 shrink-0 text-[#14532d]" />
          <div>
            <p className="text-[14px] font-bold">Open 8am – 11pm</p>
            <p className="text-[13px] text-[#78716c]">Every day, including Sunday.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
