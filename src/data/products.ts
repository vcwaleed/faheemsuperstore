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

// Small-store catalog: every item is between Rs. 30 and Rs. 150.
// Every biscuit packet is Rs. 50.
export const categories: Category[] = [
  { slug: "biscuits-nimko", name: "Biscuits & Nimko", image: img("1590080874088-eec64895b423"), note: "Every biscuit packet Rs. 50" },
  { slug: "tea-drinks", name: "Tea & Drinks", image: img("1544787219-7f47ccb76574"), note: "Chai patti, cola & cold drinks" },
  { slug: "food-grocery", name: "Food & Grocery", image: img("1542838132-92c53300491e"), note: "Daily food, small packs" },
  { slug: "cleaning", name: "Cleaning", image: img("1563453392212-326f5e854473"), note: "Dishwash, detergent & floor care" },
  { slug: "household", name: "Household", image: img("1600857544200-b2f666a9a2ec"), note: "Soap, shampoo & home basics" },
  { slug: "kids-snacks", name: "Kids Snacks", image: img("1566478989037-eec170784d0b"), note: "Juice, chips & small treats" },
];

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? "Shop";

export const products: Product[] = [
  // Biscuits & Nimko
  { id: "chocolate-biscuits", name: "Chocolate Biscuits", category: "biscuits-nimko", pack: "1 packet", price: 50, image: img("1590080874088-eec64895b423"), blurb: "Chocolate biscuits for chai time and kids.", packs: [{ label: "1 packet", price: 50 }], popular: true },
  { id: "cream-biscuits", name: "Cream Biscuits", category: "biscuits-nimko", pack: "1 packet", price: 50, image: img("1499636136210-6f4ee915583e"), blurb: "Sweet cream biscuits, a family favourite.", packs: [{ label: "1 packet", price: 50 }] },
  { id: "plain-tea-biscuits", name: "Plain Tea Biscuits", category: "biscuits-nimko", pack: "1 packet", price: 50, image: img("1558961363-fa8fdf82db35"), blurb: "Classic biscuits made for dunking in chai.", packs: [{ label: "1 packet", price: 50 }], essential: true },
  { id: "sandwich-biscuits", name: "Sandwich Biscuits", category: "biscuits-nimko", pack: "1 packet", price: 50, image: img("1612203985729-70726954388c"), blurb: "Two biscuits with a sweet cream filling.", packs: [{ label: "1 packet", price: 50 }] },
  { id: "wafer-biscuits", name: "Wafer Biscuits", category: "biscuits-nimko", pack: "1 packet", price: 50, image: img("1571115177098-24ec42ed204d"), blurb: "Light, crispy wafers with cream layers.", packs: [{ label: "1 packet", price: 50 }] },
  { id: "mix-nimko", name: "Mix Nimko", category: "biscuits-nimko", pack: "50g packet", price: 50, image: img("1567892737950-30c4db37cd89"), blurb: "Crunchy mix nimko for tea time.", packs: [{ label: "50g packet", price: 50 }, { label: "100g packet", price: 100 }], essential: true, popular: true },
  { id: "spicy-nimko", name: "Spicy Nimko", category: "biscuits-nimko", pack: "100g packet", price: 100, image: img("1508061253366-f7da158b6d46"), blurb: "Spicy, crunchy nimko \u2014 bigger packet for sharing.", packs: [{ label: "100g packet", price: 100 }] },
  { id: "dal-moong-nimko", name: "Dal Moong Nimko", category: "biscuits-nimko", pack: "45g packet", price: 50, image: img("1515543904379-3d757afe72e4"), blurb: "Chatpata dal moong, small packet, full taste.", packs: [{ label: "45g packet", price: 50 }] },
  // Tea & Drinks
  { id: "black-tea", name: "Black Tea (Chai Patti)", category: "tea-drinks", pack: "95g pack", price: 140, image: img("1544787219-7f47ccb76574"), blurb: "Strong chai patti \u2014 morning tea done right.", packs: [{ label: "95g pack", price: 140 }], essential: true, popular: true },
  { id: "green-tea", name: "Green Tea", category: "tea-drinks", pack: "50g pack", price: 120, image: img("1622480916113-9000ac49b79d"), blurb: "A light green tea after meals.", packs: [{ label: "50g pack", price: 120 }] },
  { id: "cola-drink", name: "Cola Drink", category: "tea-drinks", pack: "345ml bottle", price: 70, image: img("1581636625402-29b2a704ef13"), blurb: "Chilled cola, single bottle.", packs: [{ label: "345ml bottle", price: 70 }], popular: true },
  { id: "orange-drink", name: "Orange Drink", category: "tea-drinks", pack: "345ml bottle", price: 70, image: img("1600271886742-f049cd451bba"), blurb: "Sweet orange fizzy drink, chilled.", packs: [{ label: "345ml bottle", price: 70 }] },
  { id: "lemon-soda", name: "Lemon Soda", category: "tea-drinks", pack: "345ml bottle", price: 70, image: img("1556679343-c7306c1976bc"), blurb: "Fresh lemon soda for hot days.", packs: [{ label: "345ml bottle", price: 70 }] },
  { id: "mineral-water", name: "Mineral Water", category: "tea-drinks", pack: "500ml bottle", price: 50, image: img("1616118132534-381148898bb4"), blurb: "Clean drinking water, small bottle.", packs: [{ label: "500ml bottle", price: 50 }], essential: true },
  { id: "milk-pack", name: "Milk Pack", category: "tea-drinks", pack: "250ml pack", price: 100, image: img("1550583724-b2692b85b150"), blurb: "Milk for chai and the kids.", packs: [{ label: "250ml pack", price: 100 }], essential: true },
  // Food & Grocery
  { id: "sugar", name: "Sugar (Cheeni)", category: "food-grocery", pack: "500g pack", price: 80, image: img("1518110925495-5fe2fda0442c"), blurb: "Everyday sugar for chai and cooking.", packs: [{ label: "500g pack", price: 80 }], essential: true },
  { id: "table-salt", name: "Table Salt", category: "food-grocery", pack: "800g pack", price: 70, image: img("1532336414038-cf19250c5757"), blurb: "Iodized salt for everyday cooking.", packs: [{ label: "800g pack", price: 70 }], essential: true },
  { id: "bread", name: "Bread", category: "food-grocery", pack: "Small loaf", price: 130, image: img("1549931319-a545dcf3bc73"), blurb: "Soft slices for sandwiches and toast.", packs: [{ label: "Small loaf", price: 130 }], popular: true },
  { id: "eggs", name: "Farm Eggs", category: "food-grocery", pack: "4 pcs", price: 120, image: img("1506976785307-8732e854ad03"), blurb: "Fresh eggs for breakfast.", packs: [{ label: "4 pcs", price: 120 }], essential: true },
  { id: "cooking-oil-pouch", name: "Cooking Oil Pouch", category: "food-grocery", pack: "200ml pouch", price: 140, image: img("1474979266404-7eaacbcd87c5"), blurb: "Small oil pouch for daily cooking.", packs: [{ label: "200ml pouch", price: 140 }] },
  { id: "butter", name: "Butter", category: "food-grocery", pack: "50g pack", price: 120, image: img("1589985270826-4b7bb135bc9d"), blurb: "For paratha, toast and cooking.", packs: [{ label: "50g pack", price: 120 }] },
  { id: "tomato-ketchup", name: "Tomato Ketchup", category: "food-grocery", pack: "100g pack", price: 90, image: img("1592924357228-91a4daadcfea"), blurb: "With fries, pakoray and every kids' plate.", packs: [{ label: "100g pack", price: 90 }] },
  { id: "instant-noodles", name: "Instant Noodles", category: "food-grocery", pack: "1 packet", price: 50, image: img("1621996346565-e3dbc646d9a9"), blurb: "Quick noodles for evening hunger.", packs: [{ label: "1 packet", price: 50 }], popular: true },
  { id: "rice", name: "Rice", category: "food-grocery", pack: "500g pack", price: 150, image: img("1586201375761-83865001e31c"), blurb: "Clean rice for daily home cooking.", packs: [{ label: "500g pack", price: 150 }] },
  { id: "atta", name: "Atta (Flour)", category: "food-grocery", pack: "1kg pack", price: 150, image: img("1610725664285-7c57e6eeac3f"), blurb: "Small atta pack for soft roti.", packs: [{ label: "1kg pack", price: 150 }] },
  // Cleaning
  { id: "dishwash-bar", name: "Dishwash Bar", category: "cleaning", pack: "1 bar", price: 60, image: img("1584305574647-0cc949a2bb9f"), blurb: "For daily bartan washing.", packs: [{ label: "1 bar", price: 60 }], essential: true },
  { id: "dishwash-liquid", name: "Dishwash Liquid", category: "cleaning", pack: "100ml bottle", price: 110, image: img("1528740561666-dc2479dc08ab"), blurb: "Cuts grease fast, gentle on hands.", packs: [{ label: "100ml bottle", price: 110 }], popular: true },
  { id: "washing-powder", name: "Washing Powder", category: "cleaning", pack: "200g pack", price: 120, image: img("1582735689369-4fe89db7114c"), blurb: "For everyday family laundry.", packs: [{ label: "200g pack", price: 120 }], essential: true },
  { id: "detergent-sachets", name: "Detergent Sachets", category: "cleaning", pack: "Pack of 6", price: 60, image: img("1610557892470-55d9e80c0bce"), blurb: "Small sachets, one wash at a time.", packs: [{ label: "Pack of 6", price: 60 }] },
  { id: "floor-cleaner", name: "Floor Cleaner", category: "cleaning", pack: "250ml bottle", price: 130, image: img("1584813470613-5b1c1cad3d69"), blurb: "For tiles and marble, fresh clean smell.", packs: [{ label: "250ml bottle", price: 130 }] },
  { id: "bleach-liquid", name: "Bleach Liquid", category: "cleaning", pack: "250ml bottle", price: 80, image: img("1583947215259-38e31be8751f"), blurb: "For bathroom and kitchen cleaning.", packs: [{ label: "250ml bottle", price: 80 }] },
  // Household
  { id: "bath-soap", name: "Bath Soap", category: "household", pack: "100g bar", price: 130, image: img("1600857544200-b2f666a9a2ec"), blurb: "Mild, nicely scented soap for daily use.", packs: [{ label: "100g bar", price: 130 }], essential: true },
  { id: "shampoo-sachets", name: "Shampoo Sachets", category: "household", pack: "Pack of 6", price: 60, image: img("1535585209827-a15fcdbc4c2d"), blurb: "Small shampoo sachets for everyday hair care.", packs: [{ label: "Pack of 6", price: 60 }], popular: true },
  { id: "toothpaste", name: "Toothpaste", category: "household", pack: "35g tube", price: 140, image: img("1556228720-195a672e8a03"), blurb: "Small tube, fresh mint taste.", packs: [{ label: "35g tube", price: 140 }], essential: true },
  { id: "toothbrush", name: "Toothbrush", category: "household", pack: "1 pc", price: 60, image: img("1607613009820-a29f7bb81c04"), blurb: "Soft bristles for the whole family.", packs: [{ label: "1 pc", price: 60 }] },
  { id: "tissue-roll", name: "Tissue Roll", category: "household", pack: "1 roll", price: 60, image: img("1584556812952-905ffd0c611a"), blurb: "Soft tissue roll for home use.", packs: [{ label: "1 roll", price: 60 }] },
  { id: "candle", name: "Candle", category: "household", pack: "1 pc", price: 80, image: img("1603006905003-be475563bc59"), blurb: "For load-shedding nights and home use.", packs: [{ label: "1 pc", price: 80 }] },
  // Kids Snacks
  { id: "potato-chips", name: "Potato Chips", category: "kids-snacks", pack: "1 packet", price: 50, image: img("1566478989037-eec170784d0b"), blurb: "Crispy chips for small hunger.", packs: [{ label: "1 packet", price: 50 }], essential: true, popular: true },
  { id: "juice-pack", name: "Juice Pack", category: "kids-snacks", pack: "200ml pack", price: 60, image: img("1621506289937-a8e4df240d0b"), blurb: "Chilled juice for lunch boxes.", packs: [{ label: "200ml pack", price: 60 }], popular: true },
  { id: "candy-toffee", name: "Candy & Toffee", category: "kids-snacks", pack: "1 packet", price: 50, image: img("1582058091505-f87a2e55a40f"), blurb: "Sweet candies for a small treat.", packs: [{ label: "1 packet", price: 50 }] },
  { id: "chocolate-bar", name: "Chocolate Bar", category: "kids-snacks", pack: "1 bar", price: 80, image: img("1599599810769-bcde5a160d32"), blurb: "A small chocolate treat.", packs: [{ label: "1 bar", price: 80 }] },
  { id: "cupcake", name: "Cup Cake", category: "kids-snacks", pack: "1 pc", price: 50, image: img("1599785209796-786432b228bc"), blurb: "Soft cup cake for kids.", packs: [{ label: "1 pc", price: 50 }] },
  { id: "lollipop", name: "Lollipop", category: "kids-snacks", pack: "1 pc", price: 30, image: img("1567653418876-5bb0e566e1c2"), blurb: "Sweet lollipops, kids' favourite.", packs: [{ label: "1 pc", price: 30 }] },
  { id: "popcorn", name: "Popcorn", category: "kids-snacks", pack: "1 packet", price: 50, image: img("1585647347483-22b66260dfff"), blurb: "Light popcorn for movie time at home.", packs: [{ label: "1 packet", price: 50 }] },
];

export const formatRs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
