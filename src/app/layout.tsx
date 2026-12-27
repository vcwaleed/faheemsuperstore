import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

export const metadata: Metadata = {
  title: "Faheem Super Store — Roz ki zaroorat, ek hi jagah",
  description:
    "Your neighbourhood utility store: cleaning items, food and grocery, cooking oil and ghee, tea, biscuits and kids' snacks. Cash on Delivery.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icons/icon.svg", apple: "/icons/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#14532d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ServiceWorkerRegister />
        <Header />
        <main className="mx-auto w-full max-w-6xl px-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
