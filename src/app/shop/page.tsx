"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import CategoryCapsules from "@/components/CategoryCapsules";
import ProductCard from "@/components/ProductCard";
import { categoryName, products } from "@/data/products";

function ShopInner() {
  const params = useSearchParams();
  const category = params.get("category") ?? "";
  const [q, setQ] = useState(params.get("q") ?? "");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        categoryName(p.category).toLowerCase().includes(needle)
      );
    });
  }, [category, q]);

  return (
    <div className="pb-4 pt-5">
      <h1 className="font-serif text-[26px] font-bold text-[#292524]">
        {category ? categoryName(category) : "All Items"}
      </h1>
      <p className="mt-1 text-[13px] text-[#78716c]">
        {filtered.length} item{filtered.length === 1 ? "" : "s"} · prices include tax
      </p>

      <div className="mt-4">
        <CategoryCapsules active={category || undefined} />
      </div>

      <div
        className="mt-3 flex max-w-md items-center gap-2 rounded-full border border-[#e7dfce] bg-[#fffdf8] px-4"
        style={{ height: 42 }}
      >
        <Search size={18} className="shrink-0 text-[#78716c]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search in store…"
          className="w-full bg-transparent text-[14px] outline-none placeholder:text-[#a8a29e]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-8 text-center">
          <p className="font-serif text-[18px] font-bold">Nothing found</p>
          <p className="mt-1 text-[14px] text-[#78716c]">
            Try a different name — or ask at the counter, we may have it in the back.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<p className="py-10 text-[14px] text-[#78716c]">Loading shop…</p>}>
      <ShopInner />
    </Suspense>
  );
}
