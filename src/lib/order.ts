import { formatRs } from "@/data/products";
import type { CartItem } from "@/store/cart";

export type DeliveryDistance = "under-1km" | "1km-or-more";

export const DELIVERY_CHARGE_RS = 10;
export const FREE_DELIVERY_UNDER_KM = 1;

export const deliveryChargeFor = (distance: DeliveryDistance) =>
  distance === "under-1km" ? 0 : DELIVERY_CHARGE_RS;

export const deliveryLabelFor = (distance: DeliveryDistance) =>
  distance === "under-1km"
    ? "Under 1 km — Free delivery"
    : "1 km or more — Rs. 10 delivery";

export const distanceBandForKm = (km: number): DeliveryDistance =>
  km < FREE_DELIVERY_UNDER_KM ? "under-1km" : "1km-or-more";

export const formatDistanceKm = (km: number) =>
  km < 1 ? `${km.toFixed(2)} km` : `${km.toFixed(1)} km`;

// Store location comes from env so the real shop coordinates are never
// hardcoded. Set NEXT_PUBLIC_STORE_LAT / NEXT_PUBLIC_STORE_LNG in
// .env.local (see .env.example). Returns null when not set up yet.
export function storeCoordinates(): { lat: number; lng: number } | null {
  const lat = Number(process.env.NEXT_PUBLIC_STORE_LAT);
  const lng = Number(process.env.NEXT_PUBLIC_STORE_LNG);
  if (
    !process.env.NEXT_PUBLIC_STORE_LAT ||
    !process.env.NEXT_PUBLIC_STORE_LNG ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    return null;
  }
  return { lat, lng };
}

// Straight-line distance between two lat/lng points, in kilometres.
export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function makeOrderNumber(): string {
  return `FSS-${String(Date.now()).slice(-6)}`;
}

export type OrderDetails = {
  orderNumber: string;
  name: string;
  phone: string;
  address: string;
  distance: DeliveryDistance;
  // Measured store-to-customer distance when location was shared.
  distanceKm?: number;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
};

export function buildWhatsAppMessage(order: OrderDetails): string {
  const distanceLine =
    order.distanceKm !== undefined
      ? `Distance: ${formatDistanceKm(order.distanceKm)} from store — ${deliveryLabelFor(order.distance)}`
      : `Distance: ${deliveryLabelFor(order.distance)}`;
  const lines = [
    `New order — Faheem Super Store`,
    `Order: ${order.orderNumber}`,
    ``,
    `Name: ${order.name}`,
    `Mobile: ${order.phone}`,
    `Address: ${order.address}`,
    distanceLine,
    ``,
    `Items:`,
    ...order.items.map(
      (i) =>
        `- ${i.name} (${i.pack}) x ${i.qty} = ${formatRs(i.price * i.qty)}`
    ),
    ``,
    `Subtotal: ${formatRs(order.subtotal)}`,
    `Delivery: ${order.delivery === 0 ? "Free" : formatRs(order.delivery)}`,
    `Total to pay: ${formatRs(order.total)}`,
    `Payment: Cash on Delivery`,
    `Final price to be confirmed by store on WhatsApp.`,
    `Terms and conditions apply.`,
  ];
  return lines.join("\n");
}

export function whatsappOrderUrl(order: OrderDetails): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const number = raw.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(
    buildWhatsAppMessage(order)
  )}`;
}
