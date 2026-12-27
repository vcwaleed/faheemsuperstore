import { formatRs } from "@/data/products";
import type { CartItem } from "@/store/cart";

export type DeliveryDistance = "under-1km" | "1km-or-more";

export const DELIVERY_CHARGE_RS = 10;

export const deliveryChargeFor = (distance: DeliveryDistance) =>
  distance === "under-1km" ? 0 : DELIVERY_CHARGE_RS;

export const deliveryLabelFor = (distance: DeliveryDistance) =>
  distance === "under-1km"
    ? "Under 1 km — Free delivery"
    : "1 km or more — Rs. 10 delivery";

export function makeOrderNumber(): string {
  return `FSS-${String(Date.now()).slice(-6)}`;
}

export type OrderDetails = {
  orderNumber: string;
  name: string;
  phone: string;
  address: string;
  distance: DeliveryDistance;
  items: CartItem[];
  subtotal: number;
  delivery: number;
  total: number;
};

export function buildWhatsAppMessage(order: OrderDetails): string {
  const lines = [
    `New order — Faheem Super Store`,
    `Order: ${order.orderNumber}`,
    ``,
    `Name: ${order.name}`,
    `Mobile: ${order.phone}`,
    `Address: ${order.address}`,
    `Distance: ${deliveryLabelFor(order.distance)}`,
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
