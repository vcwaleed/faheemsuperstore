# Faheem Super Store

PWA website for a neighbourhood utility store — cleaning items, food and
grocery, cooking oil and ghee, tea and biscuits, kids' snacks and household
basics. Frontend only with mock data for now; backend later.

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

## Delivery charges

Free delivery under 1 km; Rs. 10 at 1 km or more. Terms and conditions apply.

Developed & Designed by Talha Waleed

Version: v0.2.0
