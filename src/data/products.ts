export type Category = {
  slug: string;
  name: string;
  image: string;
  note: string;
};

export type PackOption = { label: string; price: number };

export type Product = {
  id: string;
  name: string;
  category: string;
  pack: string;
  price: number;
  oldPrice?: number;
  image: string;
  blurb: string;
  packs: PackOption[];
  essential?: boolean;
  popular?: boolean;
};

// Product photos are served from Unsplash (same photos as the approved
// design). The service worker caches them after first load for offline use.
const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=800&auto=format&fit=crop`;

export const categories: Category[] = [
  { slug: "cleaning", name: "Cleaning", image: img("1563453392212-326f5e854473"), note: "Dishwash, detergent & floor care" },
  { slug: "food-grocery", name: "Food & Grocery", image: img("1542838132-92c53300491e"), note: "Atta, rice, daal & daily food" },
  { slug: "oil-ghee", name: "Oil & Ghee", image: img("1474979266404-7eaacbcd87c5"), note: "Cooking oil and desi ghee" },
  { slug: "tea-biscuits", name: "Tea & Biscuits", image: img("1544787219-7f47ccb76574"), note: "Chai time, sorted" },
  { slug: "kids-snacks", name: "Kids Snacks", image: img("1566478989037-eec170784d0b"), note: "Juice, chips & small treats" },
  { slug: "household", name: "Household", image: img("1600857544200-b2f666a9a2ec"), note: "Soap, shampoo & home basics" },
];

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? "Shop";

export const products: Product[] = [
  // Cleaning
  { id: "dishwash-liquid", name: "Dishwash Liquid Lemon", category: "cleaning", pack: "500ml", price: 340, oldPrice: 390, image: img("1528740561666-dc2479dc08ab"), blurb: "Cuts grease fast, gentle on hands. A little goes a long way.", packs: [{ label: "250ml", price: 190 }, { label: "500ml", price: 340 }, { label: "1L", price: 620 }], essential: true, popular: true },
  { id: "washing-powder", name: "Washing Powder", category: "cleaning", pack: "1kg", price: 520, image: img("1582735689369-4fe89db7114c"), blurb: "For everyday family laundry, whites and colours both.", packs: [{ label: "500g", price: 280 }, { label: "1kg", price: 520 }, { label: "2kg", price: 980 }], essential: true },
  { id: "floor-cleaner", name: "Floor Cleaner Spray", category: "cleaning", pack: "1L", price: 450, oldPrice: 520, image: img("1584813470613-5b1c1cad3d69"), blurb: "For tiles and marble, with a fresh clean smell.", packs: [{ label: "500ml", price: 260 }, { label: "1L", price: 450 }], popular: true },
  { id: "bleach-liquid", name: "Bleach Liquid", category: "cleaning", pack: "1L", price: 280, image: img("1583947215259-38e31be8751f"), blurb: "Strong bleach for bathroom and kitchen cleaning.", packs: [{ label: "500ml", price: 160 }, { label: "1L", price: 280 }] },
  { id: "surface-cleaner", name: "Multi-Surface Cleaner", category: "cleaning", pack: "500ml", price: 390, image: img("1563453392212-326f5e854473"), blurb: "Counter, table and stove top — one spray, all clean.", packs: [{ label: "500ml", price: 390 }, { label: "Pack of 2", price: 720 }] },

  // Food & Grocery
  { id: "atta", name: "Chakki Atta", category: "food-grocery", pack: "10kg", price: 1450, oldPrice: 1550, image: img("1610725664285-7c57e6eeac3f"), blurb: "Soft-roti atta for everyday home cooking.", packs: [{ label: "5kg", price: 760 }, { label: "10kg", price: 1450 }, { label: "20kg", price: 2820 }], essential: true, popular: true },
  { id: "basmati-rice", name: "Basmati Rice", category: "food-grocery", pack: "5kg", price: 1650, image: img("1586201375761-83865001e31c"), blurb: "Long grains with real aroma — best for biryani and pulao.", packs: [{ label: "1kg", price: 360 }, { label: "5kg", price: 1650 }, { label: "10kg", price: 3180 }], essential: true, popular: true },
  { id: "mixed-spices", name: "Garam Masala Mix", category: "food-grocery", pack: "200g", price: 320, image: img("1532336414038-cf19250c5757"), blurb: "Home-style masala, freshly ground.", packs: [{ label: "100g", price: 175 }, { label: "200g", price: 320 }] },
  { id: "white-chana", name: "White Chana", category: "food-grocery", pack: "1kg", price: 380, image: img("1515543904379-3d757afe72e4"), blurb: "Clean chana for cholay, chaat and salan.", packs: [{ label: "500g", price: 205 }, { label: "1kg", price: 380 }], popular: true },
  { id: "eggs", name: "Farm Eggs", category: "food-grocery", pack: "12 pcs", price: 360, image: img("1506976785307-8732e854ad03"), blurb: "Fresh eggs every day, for breakfast.", packs: [{ label: "6 pcs", price: 190 }, { label: "12 pcs", price: 360 }, { label: "30 pcs tray", price: 860 }], essential: true },
  { id: "fresh-milk", name: "Fresh Milk", category: "food-grocery", pack: "1L", price: 280, image: img("1550583724-b2692b85b150"), blurb: "Fresh milk for chai and the kids.", packs: [{ label: "500ml", price: 150 }, { label: "1L", price: 280 }] },
  { id: "bread", name: "Whole Wheat Bread", category: "food-grocery", pack: "Large loaf", price: 180, image: img("1549931319-a545dcf3bc73"), blurb: "Soft slices for sandwiches and toast.", packs: [{ label: "Small loaf", price: 120 }, { label: "Large loaf", price: 180 }] },
  { id: "tomato-ketchup", name: "Tomato Ketchup", category: "food-grocery", pack: "800g", price: 420, oldPrice: 470, image: img("1592924357228-91a4daadcfea"), blurb: "With fries, pakoray and every kids' plate.", packs: [{ label: "400g", price: 240 }, { label: "800g", price: 420 }] },
  { id: "table-salt", name: "Table Salt", category: "food-grocery", pack: "800g", price: 90, image: img("1518110925495-5fe2fda0442c"), blurb: "Iodized salt for everyday cooking.", packs: [{ label: "800g", price: 90 }, { label: "Pack of 3", price: 250 }] },

  // Oil & Ghee
  { id: "cooking-oil", name: "Cooking Oil", category: "oil-ghee", pack: "1L", price: 560, oldPrice: 610, image: img("1474979266404-7eaacbcd87c5"), blurb: "Light, clean oil for everyday cooking.", packs: [{ label: "1L", price: 560 }, { label: "3L", price: 1620 }, { label: "5L", price: 2650 }], essential: true, popular: true },
  { id: "desi-ghee", name: "Desi Ghee", category: "oil-ghee", pack: "1kg", price: 1850, image: img("1589985270826-4b7bb135bc9d"), blurb: "One spoon on daal or paratha, full flavour.", packs: [{ label: "500g", price: 950 }, { label: "1kg", price: 1850 }], popular: true },

  // Tea & Biscuits
  { id: "black-tea", name: "Black Tea (Chai Patti)", category: "tea-biscuits", pack: "475g", price: 1450, oldPrice: 1580, image: img("1544787219-7f47ccb76574"), blurb: "Strong chai patti — morning tea done right.", packs: [{ label: "190g", price: 620 }, { label: "475g", price: 1450 }, { label: "950g", price: 2790 }], essential: true, popular: true },
  { id: "green-tea", name: "Green Tea", category: "tea-biscuits", pack: "100g", price: 480, image: img("1622480916113-9000ac49b79d"), blurb: "A light green tea after meals.", packs: [{ label: "100g", price: 480 }, { label: "200g", price: 900 }] },
  { id: "tea-biscuits", name: "Tea Biscuits Family Pack", category: "tea-biscuits", pack: "6 rolls", price: 420, image: img("1499636136210-6f4ee915583e"), blurb: "Classic biscuits made for dunking in chai.", packs: [{ label: "3 rolls", price: 230 }, { label: "6 rolls", price: 420 }], essential: true, popular: true },
  { id: "choc-chip-cookies", name: "Chocolate Chip Cookies", category: "tea-biscuits", pack: "300g", price: 350, image: img("1558961363-fa8fdf82db35"), blurb: "A favourite with kids and grown-ups alike.", packs: [{ label: "150g", price: 190 }, { label: "300g", price: 350 }] },

  // Kids Snacks
  { id: "orange-juice", name: "Orange Juice", category: "kids-snacks", pack: "1L", price: 320, image: img("1621506289937-a8e4df240d0b"), blurb: "Chilled juice for lunch boxes and home.", packs: [{ label: "200ml x 6", price: 360 }, { label: "1L", price: 320 }], popular: true },
  { id: "potato-chips", name: "Potato Chips", category: "kids-snacks", pack: "Pack of 6", price: 300, oldPrice: 360, image: img("1566478989037-eec170784d0b"), blurb: "Crispy chips for small hunger.", packs: [{ label: "Pack of 6", price: 300 }, { label: "Pack of 12", price: 570 }], essential: true },
  { id: "chocolate-bars", name: "Chocolate Bars", category: "kids-snacks", pack: "Pack of 5", price: 550, image: img("1621939514649-280e2ee25f60"), blurb: "A small treat, for good marks or just because.", packs: [{ label: "Pack of 5", price: 550 }, { label: "Pack of 10", price: 1050 }] },
  { id: "instant-noodles", name: "Instant Noodles Chicken", category: "kids-snacks", pack: "Pack of 5", price: 450, image: img("1621996346565-e3dbc646d9a9"), blurb: "Quick noodles for evening hunger.", packs: [{ label: "Pack of 5", price: 450 }, { label: "Pack of 10", price: 860 }], popular: true },

  // Household
  { id: "bath-soap", name: "Bath Soap", category: "household", pack: "Pack of 3", price: 270, image: img("1600857544200-b2f666a9a2ec"), blurb: "Mild, nicely scented soap for daily use.", packs: [{ label: "1 bar", price: 100 }, { label: "Pack of 3", price: 270 }], essential: true },
  { id: "shampoo", name: "Herbal Shampoo", category: "household", pack: "360ml", price: 650, oldPrice: 720, image: img("1535585209827-a15fcdbc4c2d"), blurb: "Gentle herbal shampoo for everyday hair care.", packs: [{ label: "180ml", price: 360 }, { label: "360ml", price: 650 }] },
  { id: "toothbrush", name: "Toothbrush Soft", category: "household", pack: "Pack of 2", price: 220, image: img("1607613009820-a29f7bb81c04"), blurb: "Soft bristles for the whole family.", packs: [{ label: "Pack of 2", price: 220 }, { label: "Pack of 4", price: 410 }] },
  { id: "hand-soap-bars", name: "Hand Soap Bars", category: "household", pack: "Pack of 2", price: 240, image: img("1584305574647-0cc949a2bb9f"), blurb: "Keep one by every wash basin.", packs: [{ label: "Pack of 2", price: 240 }] },
];

export const formatRs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
