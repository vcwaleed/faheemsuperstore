import Link from "next/link";

export default function OfflinePage() {
  return (
    <div className="pb-4 pt-14 text-center">
      <h1 className="font-serif text-[26px] font-bold">You are offline</h1>
      <p className="mx-auto mt-2 max-w-sm text-[14px] leading-relaxed text-[#57534e]">
        Looks like the internet is down. Faheem Super Store will open again as soon as you are back online.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
        style={{ height: 46 }}
      >
        Try again
      </Link>
    </div>
  );
}
