import type { Metadata } from "next";

// Cart pages are personal — keep them out of Google.
export const metadata: Metadata = {
  title: "Your Cart",
  description: "Your Faheem Super Store cart.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: false },
};

export default function CartLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
