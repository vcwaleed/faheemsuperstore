"use client";

import { useState } from "react";
import Link from "next/link";
import { Banknote, CheckCircle2, LocateFixed, MessageCircle, Truck } from "lucide-react";
import { formatRs } from "@/data/products";
import { cartSubtotal, useCart } from "@/store/cart";
import {
  deliveryChargeFor,
  deliveryLabelFor,
  distanceBandForKm,
  formatDistanceKm,
  haversineKm,
  makeOrderNumber,
  storeCoordinates,
  whatsappOrderUrl,
  type DeliveryDistance,
  type OrderDetails,
} from "@/lib/order";

type PlacedOrder = {
  details: OrderDetails;
  whatsappUrl: string | null;
};

export default function CheckoutPage() {
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [distance, setDistance] = useState<DeliveryDistance>("under-1km");
  const [detectedKm, setDetectedKm] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState<string | null>(null);
  const store = storeCoordinates();
  const subtotal = cartSubtotal(items);
  const delivery = deliveryChargeFor(distance);

  if (placed) {
    const { details, whatsappUrl } = placed;
    return (
      <div className="pb-4 pt-10">
        <div className="mx-auto max-w-md rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-8 text-center">
          <CheckCircle2 size={48} className="mx-auto text-[#14532d]" />
          <h1 className="mt-3 font-serif text-[24px] font-bold">Order placed!</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-[#57534e]">
            Thank you! Your order <strong>{details.orderNumber}</strong> is confirmed.
            Please keep <strong>{formatRs(details.total)}</strong> ready — cash on delivery.
          </p>
          <p className="mt-2 text-[13px] text-[#78716c]">
            {details.distanceKm !== undefined
              ? `${formatDistanceKm(details.distanceKm)} from the store — ${deliveryLabelFor(details.distance)}. `
              : `${deliveryLabelFor(details.distance)}. `}
            Terms and conditions apply.
          </p>
          {whatsappUrl ? (
            <>
              <p className="mt-3 text-[13px] text-[#78716c]">
                We opened WhatsApp with your full order detail — just press send
                there so the store receives it. If it did not open, use this button:
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#1faa55] px-6 text-[14px] font-bold text-white"
                style={{ height: 48 }}
              >
                <MessageCircle size={18} /> Send order on WhatsApp
              </a>
            </>
          ) : (
            <>
              <p className="mt-3 text-[13px] text-[#78716c]">
                WhatsApp ordering is not set up yet — the store number still
                needs to be added. We will call you shortly to confirm before dispatch.
              </p>
              <button
                type="button"
                disabled
                className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#d6d3d1] px-6 text-[14px] font-bold text-[#78716c]"
                style={{ height: 48 }}
              >
                <MessageCircle size={18} /> Send order on WhatsApp
              </button>
            </>
          )}
          <Link
            href="/"
            className="mt-4 inline-flex items-center rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
            style={{ height: 46 }}
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pb-4 pt-10 text-center">
        <h1 className="font-serif text-[24px] font-bold">Your cart is empty</h1>
        <p className="mt-2 text-[14px] text-[#78716c]">Add a few items first, then check out.</p>
        <Link
          href="/shop"
          className="mt-5 inline-flex items-center rounded-full bg-[#14532d] px-6 text-[14px] font-bold text-white"
          style={{ height: 46 }}
        >
          Go to shop
        </Link>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-[#d6cdb4] bg-white px-4 py-3 text-[15px] outline-none focus:border-[#14532d]";

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    const details: OrderDetails = {
      orderNumber: makeOrderNumber(),
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      distance,
      distanceKm: detectedKm ?? undefined,
      items: items.map((i) => ({ ...i })),
      subtotal,
      delivery,
      total: subtotal + delivery,
    };
    const url = whatsappOrderUrl(details);
    setPlaced({ details, whatsappUrl: url });
    clear();
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  }

  function useMyLocation() {
    if (!store) {
      setLocationNote(
        "Store location is not set up yet, so distance cannot be measured. Please choose your distance below."
      );
      return;
    }
    if (!("geolocation" in navigator)) {
      setLocationNote(
        "Location is not available on this device. Please choose your distance below."
      );
      return;
    }
    setLocating(true);
    setLocationNote(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const km = haversineKm(store, {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setDetectedKm(km);
        setDistance(distanceBandForKm(km));
        setLocating(false);
        setLocationNote(
          `You are ${formatDistanceKm(km)} from the store — ${
            km < 1 ? "free delivery applied." : "Rs. 10 delivery applied."
          } You can still change it below.`
        );
      },
      () => {
        setLocating(false);
        setLocationNote(
          "Location permission was not given, so we could not measure the distance. Please choose your distance below."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const distanceOptions: { value: DeliveryDistance; title: string; note: string }[] = [
    {
      value: "under-1km",
      title: "Under 1 km",
      note: "Free delivery",
    },
    {
      value: "1km-or-more",
      title: "1 km or more",
      note: "Rs. 10 delivery",
    },
  ];

  return (
    <div className="pb-4 pt-5">
      <h1 className="font-serif text-[26px] font-bold text-[#292524]">Checkout</h1>
      <p className="mt-1 text-[13px] text-[#78716c]">Just your name, number and address — leave the rest to us.</p>

      <form
        className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_340px]"
        onSubmit={placeOrder}
      >
        <div className="space-y-4 rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-[13px] font-bold">Your name</label>
            <input
              id="name"
              required
              placeholder="e.g. Ahmed Raza"
              className={inputCls}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-[13px] font-bold">Mobile number</label>
            <input
              id="phone"
              required
              type="tel"
              inputMode="tel"
              placeholder="03xx-xxxxxxx"
              className={inputCls}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="address" className="mb-1.5 block text-[13px] font-bold">Delivery address</label>
            <textarea
              id="address"
              required
              rows={3}
              placeholder="House, street, area — add a nearby landmark if it helps"
              className={inputCls}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold">
              <Truck size={15} className="text-[#14532d]" />
              How far is your home from the store?
            </legend>
            <button
              type="button"
              onClick={useMyLocation}
              disabled={locating}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#14532d] bg-white text-[14px] font-bold text-[#14532d] disabled:opacity-60"
              style={{ height: 44 }}
            >
              <LocateFixed size={17} />
              {locating ? "Finding your location…" : "Use my location"}
            </button>
            {locationNote ? (
              <p className="mb-3 rounded-xl bg-[#f0f7ee] px-3.5 py-2.5 text-[13px] font-semibold text-[#14532d]">
                {locationNote}
              </p>
            ) : !store ? (
              <p className="mb-3 text-[12px] text-[#78716c]">
                Store location is not set up yet — please choose your distance
                below.
              </p>
            ) : (
              <p className="mb-3 text-[12px] text-[#78716c]">
                Tap “Use my location” and we will measure the distance from
                the store and apply the delivery charge automatically.
              </p>
            )}
            <div className="grid grid-cols-2 gap-3">
              {distanceOptions.map((option) => {
                const selected = distance === option.value;
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-xl border p-3.5 ${
                      selected
                        ? "border-[#14532d] bg-[#f0f7ee]"
                        : "border-[#d6cdb4] bg-white"
                    }`}
                    style={{ minHeight: 72 }}
                  >
                    <span className="flex items-start gap-2">
                      <input
                        type="radio"
                        name="distance"
                        value={option.value}
                        checked={selected}
                        onChange={() => {
                          setDistance(option.value);
                          if (detectedKm !== null) {
                            setDetectedKm(null);
                            setLocationNote(
                              "Distance changed by you — your choice below will be used."
                            );
                          }
                        }}
                        className="mt-0.5 shrink-0 accent-[#14532d]"
                      />
                      <span>
                        <span className="block text-[14px] font-bold leading-tight">
                          {option.title}
                        </span>
                        <span className="mt-0.5 block text-[13px] font-semibold text-[#14532d]">
                          {option.note}
                        </span>
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-2 text-[12px] text-[#78716c]">
              Free delivery under 1 km, Rs. 10 at 1 km or more. Terms and conditions apply.
            </p>
          </fieldset>

          <div className="flex items-center gap-3 rounded-xl border border-[#14532d] bg-[#f0f7ee] p-4">
            <Banknote size={24} className="shrink-0 text-[#14532d]" />
            <div>
              <p className="text-[14px] font-bold">Cash on Delivery</p>
              <p className="text-[13px] text-[#57534e]">Pay in cash when your order arrives at your door.</p>
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#e7dfce] bg-[#fffdf8] p-5">
          <h2 className="font-serif text-[18px] font-bold">Your Order</h2>
          <ul className="mt-3 space-y-2 text-[13px]">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between gap-3">
                <span className="text-[#44403c]">
                  {i.name} <span className="text-[#a8a29e]">({i.pack}) × {i.qty}</span>
                </span>
                <span className="shrink-0 font-semibold">{formatRs(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-[#efe8d8] pt-3 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Subtotal</dt>
              <dd className="font-semibold">{formatRs(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#57534e]">Delivery</dt>
              <dd className="font-semibold">{delivery === 0 ? "Free" : formatRs(delivery)}</dd>
            </div>
            <div className="flex justify-between text-[16px]">
              <dt className="font-bold">Total to pay</dt>
              <dd className="font-bold text-[#14532d]">{formatRs(subtotal + delivery)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#e8a317] text-[15px] font-bold text-[#292524] active:bg-[#d1940f]"
            style={{ height: 50 }}
          >
            <MessageCircle size={18} /> Place Order on WhatsApp
          </button>
          <p className="mt-2.5 text-center text-[12px] leading-relaxed text-[#78716c]">
            Your order detail will open in WhatsApp to send to the store.
            Terms and conditions apply.
          </p>
        </aside>
      </form>
    </div>
  );
}
