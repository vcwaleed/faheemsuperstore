import type { Metadata } from "next";

// Checkout is personal — keep it out of Google.
export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Faheem Super Store order. Cash on Delivery.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
