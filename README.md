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

## SEO, sitemap and Google ranking

The site ships with a sitemap (`/sitemap.xml` — home, shop, all categories
and every product), `robots.txt` (cart/checkout/offline kept out of Google),
unique title/description/canonical/Open Graph/Twitter metadata per page
(home, shop, each category, each product), a generated share image, geo
meta tags (Pakistan, plus the shop position when lat/lng are set), and
JSON-LD structured data (Store, WebSite, product lists, Product with PKR
price, breadcrumbs). No address, hours or reviews are claimed in the schema
until the real ones are confirmed.

One env variable makes all of it point at the real site — set it in the
Vercel project env (and `.env.local` for local work), then redeploy:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

No trailing slash. If it is empty the site falls back to
`http://localhost:3000`, which must never be submitted to Google.

To get indexed and rank on Google:

1. Deploy with `NEXT_PUBLIC_SITE_URL` set to the live domain.
2. Open [Google Search Console](https://search.google.com/search-console),
   add the domain/URL-prefix property and verify ownership — either by DNS,
   or choose the "HTML tag" method and put the token in
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click Verify.
3. In Search Console → Sitemaps, submit `sitemap.xml`.
4. For local ranking ("kiryana store near me"), also create a free
   [Google Business Profile](https://www.google.com/business/) for the shop
   with the same name, address, hours and phone, and link the website —
   local results come mostly from that profile plus the geo data above.

Developed & Designed by Talha Waleed

Version: v0.4.0
