# Faheem Super Store

PWA website for a neighbourhood utility store — branded biscuits
(Candy, Tuc, Rio, Prince, Gala, Sooper) and nimko, Lay's, tea and drinks
(cola, Olper's, MilkPak, Tarang), food and grocery with masala, cleaning
(Surf Excel, Bonus, Brite), household basics, kids' snacks and school
stationery. Small-store prices: every item is between Rs. 30 and
Rs. 150, every biscuit packet is Rs. 50, surf packets are Rs. 50 and an
egg is Rs. 30. Frontend only for now; backend later.

Stack: Next.js + TypeScript + Tailwind CSS + Zustand (cart, persisted).

```bash
npm install
npm run dev
```

## Editing products and prices

All products, categories and prices live in one easy file:
`src/data/products.json`. To change a price:

1. Open `src/data/products.json` and find the product by its `"name"`.
2. Change its `"price"` number — and the matching price inside `"packs"`
   if the product has pack sizes.
3. Update `"pricesUpdated"` at the top to today's date (this date is
   shown on the site with the price disclaimer).
4. Save, commit/push, and redeploy — the new price is live.

To add a product, copy an existing product block, give it a new unique
`"id"`, name, category slug, pack, price and image URL. Keep every price
between Rs. 30 and Rs. 150.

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

Version: v0.5.0
