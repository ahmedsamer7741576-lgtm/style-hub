/* =========================================================
   STYLE HUB — Product catalog
   Loaded BEFORE main.js on every page that shows products.
   ========================================================= */

const CATEGORIES = ["T-Shirts", "Hoodies", "Pants", "Jackets", "Accessories"];

/* Build an Unsplash image URL from a photo id */
function unsplash(photoId, width = 900) {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

/* Photo pools per category (each product picks 3 photos from its pool) */
const IMAGE_POOLS = {
  "T-Shirts": [
    "1521572163474-6864f9cf17ab",
    "1583743814966-8936f5b7be1a",
    "1576566588028-4147f3842f27",
  ],
  Hoodies: [
    "1556821840-3a63f95609a7",
    "1578768079052-aa76e52ff62e",
    "1620799140408-edc6dcb6d633",
  ],
  Pants: [
    "1542272604-787c3835535d",
    "1624378439575-d8705ad7ae80",
    "1473966968600-fa801b869a1a",
  ],
  Jackets: [
    "1551028719-00167b16eac5",
    "1591047139829-d91aecb6caea",
    "1544022613-e87ca75a784a",
  ],
  Accessories: [
    "1553062407-98eeb64c6a62",
    "1511499767150-a48a237f0083",
    "1584917865442-de89df76afd3",
  ],
};

/* Returns 3 image URLs for a category, rotated by `offset` so products differ */
function buildImages(category, offset) {
  const pool = IMAGE_POOLS[category];
  return [0, 1, 2].map((i) => unsplash(pool[(i + offset) % pool.length]));
}

const COLORS = {
  black: { name: "Black", hex: "#111111" },
  white: { name: "White", hex: "#f2f2ee" },
  beige: { name: "Beige", hex: "#c9b79c" },
  olive: { name: "Olive", hex: "#6b6b47" },
  navy: { name: "Navy", hex: "#1f2a44" },
  grey: { name: "Grey", hex: "#8a8a8a" },
  brown: { name: "Brown", hex: "#6f4e37" },
  blue: { name: "Washed Blue", hex: "#6f8fb0" },
};

const APPAREL_SIZES = ["S", "M", "L", "XL"];
const PANTS_SIZES = ["30", "32", "34", "36"];
const ONE_SIZE = ["One Size"];

const products = [
  /* ---------- T-Shirts ---------- */
  {
    id: 1,
    name: "Essential Oversized Tee",
    price: 450,
    category: "T-Shirts",
    description:
      "A relaxed oversized tee cut from 100% combed cotton. Soft hand-feel, dropped shoulders and a clean ribbed collar make it the base layer of any wardrobe.",
    image: buildImages("T-Shirts", 0)[0],
    images: buildImages("T-Shirts", 0),
    sizes: APPAREL_SIZES,
    colors: [COLORS.white, COLORS.black, COLORS.beige],
    featured: true,
    newArrival: true,
    bestSeller: true,
  },
  {
    id: 2,
    name: "Heavyweight Boxy Tee",
    price: 520,
    category: "T-Shirts",
    description:
      "A 240 GSM heavyweight cotton tee with a boxy silhouette that holds its shape wash after wash. Finished with double-stitched hems.",
    image: buildImages("T-Shirts", 1)[0],
    images: buildImages("T-Shirts", 1),
    sizes: APPAREL_SIZES,
    colors: [COLORS.black, COLORS.olive],
    featured: false,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: 3,
    name: "Washed Graphic Tee",
    price: 480,
    category: "T-Shirts",
    description:
      "Garment-washed for a lived-in look, with a small tonal chest graphic. Slightly cropped length that pairs well with wide-leg pants.",
    image: buildImages("T-Shirts", 2)[0],
    images: buildImages("T-Shirts", 2),
    sizes: APPAREL_SIZES,
    colors: [COLORS.grey, COLORS.blue],
    featured: false,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 4,
    name: "Ribbed Slim Tee",
    price: 390,
    category: "T-Shirts",
    description:
      "A fitted ribbed-knit tee with a soft stretch. Designed to layer under jackets or wear on its own in warmer weather.",
    image: buildImages("T-Shirts", 1)[2],
    images: buildImages("T-Shirts", 2).reverse(),
    sizes: ["S", "M", "L"],
    colors: [COLORS.white, COLORS.navy],
    featured: false,
    newArrival: false,
    bestSeller: false,
  },

  /* ---------- Hoodies ---------- */
  {
    id: 5,
    name: "Core Heavyweight Hoodie",
    price: 1250,
    category: "Hoodies",
    description:
      "Our signature hoodie in brushed-back cotton fleece. Double-lined hood, kangaroo pocket and a relaxed fit made for everyday comfort.",
    image: buildImages("Hoodies", 0)[0],
    images: buildImages("Hoodies", 0),
    sizes: APPAREL_SIZES,
    colors: [COLORS.black, COLORS.grey, COLORS.beige],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 6,
    name: "Zip-Up Fleece Hoodie",
    price: 1390,
    category: "Hoodies",
    description:
      "A full-zip hoodie with a soft fleece interior and metal zipper. Clean lines and a tailored hem keep it sharp and easy to layer.",
    image: buildImages("Hoodies", 1)[0],
    images: buildImages("Hoodies", 1),
    sizes: APPAREL_SIZES,
    colors: [COLORS.navy, COLORS.black],
    featured: true,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: 7,
    name: "Studio Pullover Hoodie",
    price: 1180,
    category: "Hoodies",
    description:
      "A lightweight pullover for in-between weather. Smooth French terry fabric with a minimal tonal embroidered logo.",
    image: buildImages("Hoodies", 2)[0],
    images: buildImages("Hoodies", 2),
    sizes: APPAREL_SIZES,
    colors: [COLORS.olive, COLORS.beige],
    featured: false,
    newArrival: false,
    bestSeller: false,
  },

  /* ---------- Pants ---------- */
  {
    id: 8,
    name: "Straight Fit Chinos",
    price: 890,
    category: "Pants",
    description:
      "Classic straight-leg chinos in a durable cotton twill with a touch of stretch. Smart enough for the office, relaxed enough for weekends.",
    image: buildImages("Pants", 0)[0],
    images: buildImages("Pants", 0),
    sizes: PANTS_SIZES,
    colors: [COLORS.beige, COLORS.navy, COLORS.olive],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 9,
    name: "Relaxed Cargo Pants",
    price: 990,
    category: "Pants",
    description:
      "Utility cargo pants with a relaxed tapered leg, adjustable hem drawcords and two roomy side pockets. Cut from rugged cotton ripstop.",
    image: buildImages("Pants", 1)[0],
    images: buildImages("Pants", 1),
    sizes: PANTS_SIZES,
    colors: [COLORS.olive, COLORS.black],
    featured: false,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: 10,
    name: "Tailored Trousers",
    price: 1050,
    category: "Pants",
    description:
      "Pleated, high-waisted trousers with a fluid drape. A modern take on formal tailoring, finished with a concealed hook closure.",
    image: buildImages("Pants", 2)[0],
    images: buildImages("Pants", 2),
    sizes: PANTS_SIZES,
    colors: [COLORS.black, COLORS.grey],
    featured: false,
    newArrival: false,
    bestSeller: false,
  },

  /* ---------- Jackets ---------- */
  {
    id: 11,
    name: "Classic Denim Jacket",
    price: 1650,
    category: "Jackets",
    description:
      "A timeless trucker jacket in rigid indigo denim with copper-tone buttons. It softens and fades beautifully with wear.",
    image: buildImages("Jackets", 0)[0],
    images: buildImages("Jackets", 0),
    sizes: APPAREL_SIZES,
    colors: [COLORS.blue, COLORS.black],
    featured: true,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 12,
    name: "Bomber Jacket",
    price: 1850,
    category: "Jackets",
    description:
      "A modern bomber with a water-resistant shell, ribbed cuffs and a smooth satin lining. Lightweight warmth with a sharp silhouette.",
    image: buildImages("Jackets", 1)[0],
    images: buildImages("Jackets", 1),
    sizes: APPAREL_SIZES,
    colors: [COLORS.olive, COLORS.black],
    featured: true,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: 13,
    name: "Coach Jacket",
    price: 1450,
    category: "Jackets",
    description:
      "A snap-button coach jacket in crisp nylon twill. Unlined for easy layering, with a clean collar and two welt pockets.",
    image: buildImages("Jackets", 2)[0],
    images: buildImages("Jackets", 2),
    sizes: APPAREL_SIZES,
    colors: [COLORS.navy, COLORS.beige],
    featured: false,
    newArrival: false,
    bestSeller: false,
  },

  /* ---------- Accessories ---------- */
  {
    id: 14,
    name: "Canvas Tote Bag",
    price: 350,
    category: "Accessories",
    description:
      "A sturdy cotton canvas tote with reinforced handles and an inner pocket. Big enough for daily essentials, minimal enough for any outfit.",
    image: buildImages("Accessories", 0)[0],
    images: buildImages("Accessories", 0),
    sizes: ONE_SIZE,
    colors: [COLORS.beige, COLORS.black],
    featured: false,
    newArrival: true,
    bestSeller: false,
  },
  {
    id: 15,
    name: "Everyday Cap",
    price: 290,
    category: "Accessories",
    description:
      "A six-panel cotton cap with a curved brim, tonal embroidered logo and an adjustable strap closure.",
    image: buildImages("Accessories", 1)[0],
    images: buildImages("Accessories", 1),
    sizes: ONE_SIZE,
    colors: [COLORS.black, COLORS.navy, COLORS.beige],
    featured: false,
    newArrival: false,
    bestSeller: true,
  },
  {
    id: 16,
    name: "Minimal Crossbody Bag",
    price: 650,
    category: "Accessories",
    description:
      "A compact crossbody bag in vegan leather with an adjustable strap and zip closure. Holds your phone, wallet and keys with ease.",
    image: buildImages("Accessories", 2)[0],
    images: buildImages("Accessories", 2),
    sizes: ONE_SIZE,
    colors: [COLORS.black, COLORS.brown],
    featured: true,
    newArrival: false,
    bestSeller: false,
  },
];