export const PRODUCTS = [
  {
    slug: "makati-task-chair",
    name: "Makati Task Chair",
    cat: "chairs",
    sub: "office",
    label: "Chairs · Office",
    price: 14500,
    img: "chair_office",
    desc: "Engineered for all-day architectural focus with breathable technical mesh, responsive lumbar tension, and a cast matte-aluminum five-star base.",
    dims: "64 × 62 × 98 cm",
    mat: "Breathable technical mesh, cast aluminum base",
    finishes: ["Obsidian Mesh", "Warm Slate", "Stone Grey"],
  },
  {
    slug: "ayala-executive-chair",
    name: "Ayala Executive Chair",
    cat: "chairs",
    sub: "executive",
    label: "Chairs · Executive",
    price: 29800,
    img: "chair_executive",
    desc: "High-back leadership seating wrapped in full-grain aniline leather and framed by a sculpted solid walnut outer shell.",
    dims: "72 × 70 × 116 cm",
    mat: "Full-grain aniline leather, sculpted walnut shell",
    finishes: ["Espresso Leather", "Saddle Tan", "Charcoal"],
  },
  {
    slug: "intramuros-banquet-chair",
    name: "Intramuros Banquet Chair",
    cat: "chairs",
    sub: "banquet",
    label: "Chairs · Banquet",
    price: 6400,
    img: "chair_banquet",
    desc: "Lightweight, stackable hospitality chair pairing a slim powder-coated steel frame with stain-resistant woven upholstery.",
    dims: "46 × 52 × 84 cm",
    mat: "Powder-coated steel frame, woven performance fabric",
    finishes: ["Matte Black", "Oat Linen", "Warm Brass"],
  },
  {
    slug: "taal-dining-table",
    name: "Taal Dining Table",
    cat: "tables",
    label: "Tables",
    price: 54000,
    img: "table_taal",
    desc: "Hand-planed solid Philippine acacia dining and conference table anchored by recessed mortise-and-tenon trestle legs.",
    dims: "210 × 95 × 76 cm",
    mat: "Solid kiln-dried Philippine acacia, mortise joinery",
    finishes: ["Natural Acacia", "Smoked Oak", "Raw Matte"],
  },
  {
    slug: "siargao-modular-sofa",
    name: "Siargao Modular Sofa",
    cat: "furnitures",
    label: "Furnitures",
    price: 78900,
    img: "sofa_siargao",
    desc: "Low-slung architectural lounge seating with deep feather-wrapped cushions and removable Belgian oat-linen slipcovers.",
    dims: "260 × 98 × 74 cm",
    mat: "Kiln-dried hardwood frame, Belgian oat-linen",
    finishes: ["Oat Linen", "Sandstone", "Deep Moss"],
  },
  {
    slug: "vigan-cane-sideboard",
    name: "Vigan Cane Sideboard",
    cat: "furnitures",
    label: "Furnitures",
    price: 46200,
    img: "sideboard_vigan",
    desc: "Minimalist storage credenza featuring hand-woven solihiya rattan cane doors set inside a solid acacia cabinet.",
    dims: "180 × 45 × 78 cm",
    mat: "Solid acacia cabinetry, hand-woven solihiya cane",
    finishes: ["Natural Cane", "Walnut Stain", "Ebonized Ash"],
  },
];

export const CATEGORIES = [
  { id: "chairs", title: "Chairs", blurb: "Office, Executive, and Banquet seating.", img: "chair_office" },
  { id: "tables", title: "Tables", blurb: "Dining, conference, and work tables.", img: "table_taal" },
  { id: "furnitures", title: "Furnitures", blurb: "Sofas, credenzas, and room pieces.", img: "sideboard_vigan" },
];

export const REVIEWS = [
  {
    name: "Marisol Villanueva",
    role: "Homeowner · Makati City",
    item: "Siargao Sofa",
    quote: "The oak plinth and oat linen cushions hold their crisp silhouette even with daily family use.",
  },
  {
    name: "Arch. Paolo Santos",
    role: "Principal Architect · Makati City",
    item: "Taal Dining Table",
    quote: "We specified three custom-length Taal tables for Rockwell clients. Joinery tolerances are exact.",
  },
  {
    name: "Clarissa Lim",
    role: "Interior Designer · Cebu City",
    item: "Banaue Chair",
    quote: "Visiting the Cebu Banilad gallery helped us match the teakwood tone to our flooring cleanly.",
  },
];

export const SHOWROOMS = [
  {
    id: "makati",
    tag: "METRO MANILA FLAGSHIP",
    name: "Makati Design Studio",
    addr: "2240 Chino Roces Ave, Makati City",
    hours: "Tue–Sun · 10:00 AM – 7:00 PM",
    contact: "+63 2 8555 0142 · makati@grandsilya.ph",
    img: "showroom_makati",
  },
  {
    id: "cebu",
    tag: "VISAYAS SHOWROOM",
    name: "Cebu Banilad Gallery",
    addr: "88 AS Fortuna St, Banilad, Cebu City",
    hours: "Tue–Sun · 10:00 AM – 6:30 PM",
    contact: "+63 32 412 0198 · cebu@grandsilya.ph",
    img: "showroom_cebu",
  },
];

export const NAV = [
  ["/", "Home", "home"],
  ["/collections", "Collections", "chair"],
  ["/reviews", "Reviews", "star"],
  ["/locations", "Locations", "location_on"],
  ["/contact", "Contact Us", "mail"],
];

export const FACEBOOK_URL = "https://www.facebook.com/grandsilyaphilippines";

export function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function formatPrice(amount) {
  return `₱${amount.toLocaleString("en-PH")}`;
}
