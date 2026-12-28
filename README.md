# Faheem Super Store

PWA website for a neighbourhood utility store — biscuits and nimko, tea
and drinks (cola), food and grocery, cleaning items, household basics and
kids' snacks. Small-store prices: every item is between Rs. 30 and
Rs. 150, and every biscuit packet is Rs. 50. Frontend only with mock data
for now; backend later.

Stack: Next.js + TypeScript + Tailwind CSS + Zustand (cart, persisted).

```bash
npm install
npm run dev
```

## WhatsApp orders

Checkout sends the full order detail to the store on WhatsApp. Set the store
number in an env variable — copy `.env.example` to `.env.local` and fill it in:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=92XXXXXXXXXX
```

Use international format, digits only — no `+`, spaces or dashes
(for Pakistan: `92` followed by the number without the leading `0`).
Restart the dev server after changing it. If the variable is empty, checkout
still works and shows that WhatsApp ordering is not set up yet.

## Delivery charges and store location

Free delivery under 1 km; Rs. 10 at 1 km or more. Terms and conditions apply.

At checkout the customer can tap **Use my location**: the site measures the
distance from the store to the customer and applies the delivery charge
automatically, and the distance is included in the WhatsApp order message.
For this, set the shop's latitude and longitude in `.env.local`:

```bash
NEXT_PUBLIC_STORE_LAT=31.XXXXXX
NEXT_PUBLIC_STORE_LNG=74.XXXXXX
```

Use decimal degrees (in Google Maps, right-click the shop location and copy
the numbers shown), then restart the dev server. If these are empty, or the
customer does not allow location, checkout asks them to choose
"Under 1 km" or "1 km or more" manually instead.

Developed & Designed by Talha Waleed

Version: v0.3.0
