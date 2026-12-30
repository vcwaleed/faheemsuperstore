import type { Metadata } from "next";
import { categoryName, formatRs, type Product } from "@/data/products";
import { storeCoordinates } from "@/lib/order";

// ---------------------------------------------------------------------------
// Site-wide SEO helpers.
//
// The public site URL comes from NEXT_PUBLIC_SITE_URL (set it in .env.local
// for local work and in the Vercel project env for production, e.g.
// https://your-domain.com — no trailing slash). Canonical URLs, the sitemap,
// robots.txt, Open Graph URLs and JSON-LD all derive from it, so it must be
// the real production domain before Google is pointed at the site. When it
// is not set we fall back to localhost so local builds still work — that
// fallback must never reach production.
// ---------------------------------------------------------------------------

export const SITE_NAME = "Faheem Super Store";
export const SITE_TAGLINE = "Roz ki zaroorat, ek hi jagah";
export const SITE_DESCRIPTION =
  "Faheem Super Store is your neighbourhood kiryana and utility store in Pakistan: biscuits (every packet Rs. 50), nimko, tea, cola, grocery, cleaning and household basics from Rs. 30 to Rs. 150. Free delivery under 1 km, Rs. 10 at 1 km or more, Cash on Delivery, order on WhatsApp.";

// Verified store banner photo (same one used on the home page).
export const OG_IMAGE =
  "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop";

export function siteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[^\s/]+/.test(raw)) return raw;
  return "http://localhost:3000";
}

export const absoluteUrl = (path: string) =>
  `${siteUrl()}${path.startsWith("/") ? path : `/${path}`}`;

export const BASE_KEYWORDS = [
  "Faheem Super Store",
  "kiryana store Pakistan",
  "utility store",
  "grocery store Pakistan",
  "biscuits Rs. 50",
  "nimko",
  "chai patti",
  "cola drink",
  "home delivery grocery",
  "cash on delivery",
  "WhatsApp order grocery",
];

type PageSeo = {
  /** Page title without the "| Faheem Super Store" suffix (template adds it),
   *  unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Canonical path, e.g. "/shop" or "/shop?category=biscuits-nimko". */
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

// One place that builds title/description/canonical/hreflang/Open Graph/
// Twitter metadata so every page is consistent.
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  keywords,
  image,
  imageAlt,
  noIndex,
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  // When no image is passed, og:image/twitter:image are left unset here so
  // the generated app/opengraph-image.tsx / twitter-image.tsx are used.
  // Product pages pass their own photo explicitly.
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...(keywords ?? []), ...BASE_KEYWORDS],
    alternates: {
      canonical: path,
      languages: { "en-PK": path, "x-default": path },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_PK",
      url: path,
      title: fullTitle,
      description,
      ...(image
        ? {
            images: [
              { url: image, width: 1200, height: 630, alt: imageAlt ?? SITE_NAME },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large" as const,
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          },
        }),
  };
}

// Geo meta tags. Region is Pakistan; the exact position is only emitted when
// the shop coordinates are set in env — never invented. City/placename is
// deliberately omitted until the user confirms the store's city/address.
export function geoMeta(): Record<string, string> {
  const meta: Record<string, string> = {
    "geo.region": "PK",
    "geo.placename": "Pakistan",
  };
  const coords = storeCoordinates();
  if (coords) {
    meta["geo.position"] = `${coords.lat};${coords.lng}`;
    meta["ICBM"] = `${coords.lat}, ${coords.lng}`;
  }
  return meta;
}

// ---------------------------------------------------------------------------
// JSON-LD structured data. Only facts the site already states or that come
// from env vars: no invented address, hours, ratings or reviews.
// ---------------------------------------------------------------------------

function storeTelephone(): string | null {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  return /^\d{10,15}$/.test(digits) ? `+${digits}` : null;
}

export function storeJsonLd() {
  const coords = storeCoordinates();
  const telephone = storeTelephone();
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    "@id": `${siteUrl()}/#store`,
    name: SITE_NAME,
    slogan: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    url: `${siteUrl()}/`,
    image: OG_IMAGE,
    logo: absoluteUrl("/icons/icon.svg"),
    priceRange: "Rs. 30–150",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash on Delivery",
    ...(telephone ? { telephone } : {}),
    ...(coords
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: coords.lat,
            longitude: coords.lng,
          },
        }
      : {}),
    areaServed: { "@type": "Country", name: "Pakistan" },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl()}/#website`,
    name: SITE_NAME,
    url: `${siteUrl()}/`,
    inLanguage: "en-PK",
    publisher: { "@id": `${siteUrl()}/#store` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl()}/shop?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function itemListJsonLd(list: Product[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: list.length,
    itemListElement: list.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absoluteUrl(`/product/${p.id}`),
    })),
  };
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} (${product.pack})`,
    description: `${product.blurb} ${formatRs(product.price)} at ${SITE_NAME}. Free delivery under 1 km, Rs. 10 at 1 km or more. Cash on Delivery.`,
    image: product.image,
    category: categoryName(product.category),
    sku: product.id,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.id}`),
      priceCurrency: "PKR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${siteUrl()}/#store` },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
