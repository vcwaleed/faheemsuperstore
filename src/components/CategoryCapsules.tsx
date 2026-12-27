import Link from "next/link";
import { categories } from "@/data/products";

export default function CategoryCapsules({ active }: { active?: string }) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{ minHeight: 38 }}
    >
      <Link
        href="/shop"
        className={
          !active
            ? "shrink-0 rounded-full bg-[#14532d] px-4 py-2 text-[13px] font-bold text-white"
            : "shrink-0 rounded-full border border-[#d6cdb4] bg-[#fffdf8] px-4 py-2 text-[13px] font-semibold text-[#44403c]"
        }
      >
        All items
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/shop?category=${c.slug}`}
          className={
            active === c.slug
              ? "shrink-0 rounded-full bg-[#14532d] px-4 py-2 text-[13px] font-bold text-white"
              : "shrink-0 rounded-full border border-[#d6cdb4] bg-[#fffdf8] px-4 py-2 text-[13px] font-semibold text-[#44403c]"
          }
        >
          {c.name}
        </Link>
      ))}
    </div>
  );
}
