import type { Metadata } from "next";

// Offline fallback page — keep it out of Google.
export const metadata: Metadata = {
  title: "You are offline",
  description: "Faheem Super Store offline page.",
  alternates: { canonical: "/offline" },
  robots: { index: false, follow: false },
};

export default function OfflineLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
