/* =========================================================================
   KIRA ORGANICS — STORE DATA
   Edit this file to change products, prices, contact details and claims.
   ⚠ BEFORE LAUNCH: every item marked  // VERIFY  is placeholder content.
   Replace with real certifications, contact numbers and genuine reviews
   (invented reviews / unverified claims breach the Consumer Protection Act
   and ASCI code).
   ========================================================================= */

export type StageKey = "body";
export type ArtType = "dropper" | "pump" | "bottle" | "jar" | "tin" | "tube" | "box";

export interface Variant {
  size: string;
  /** Pack name shown in selectors / cart, e.g. "Single Pack" */
  name?: string;
  qtyBottles?: number;
  volumeMl?: number;
  sku?: string;
  price: number;
  mrp: number;
  /** Static stock count. Omit = unlimited (legacy products). 0 = out of stock. */
  stock?: number;
  /** Optional pack-specific gallery image path */
  image?: string;
}
export interface Botanical { name: string; origin: string; note: string }
export interface Product {
  id: string;
  name: string;
  sub: string;
  stage: StageKey;
  tags: string[];
  art: { type: ArtType; glass: string; cap: string; tone: string; short: string; kind: string; size?: string; collar?: string };
  variants: Variant[];
  rating: number;
  reviews: number;
  includes?: string[];
  concerns: string[];
  benefits: string[];
  /** Detailed benefit cards (title + line) — used by the featured product */
  highlights?: { title: string; text: string }[];
  /** Who the product is designed for */
  forWhom?: string;
  /** Packaging description shown on the product page */
  packaging?: string;
  /** Product-specific FAQ */
  faq?: [string, string][];
  /** Full formula disclosure: ingredient, INCI name and its role (no percentages) */
  ingredients?: { name: string; inci: string; role: string }[];
  hero: Botanical[];
  ritual: string;
  inci: string;
  safety: string;
  /** Product / manufacturer brand. Defaults to Kira Organics when omitted. */
  brand?: string;
  /** Hide from listings when false. Defaults to true. */
  visible?: boolean;
  /** Real product photos. When set, gallery uses these instead of ProductArt. */
  images?: { src: string; alt: string }[];
  overview?: string;
  features?: string[];
  specs?: { label: string; value: string }[];
  /** Remaining ingredients not yet verified by the manufacturer (names only). */
  ingredientsPending?: string[];
  seo?: { title: string; description: string; keywords?: string };
}

export const STORE_BRAND = "Kira Organics";
export const productBrand = (p: Product) => p.brand ?? STORE_BRAND;
export const isPurchasable = (v: Variant) => v.price > 0 && (v.stock === undefined || v.stock > 0);
export const variantLabel = (v: Variant) => (v.name ? `${v.name} · ${v.size}` : v.size);

export interface Coupon { type: "pct" | "flat" | "freeship"; value: number; min?: number; label: string }

export const CONFIG = {
  whatsapp: "919999999999", // VERIFY — country code + number, no "+"
  email: "care@kiraorganics.in", // VERIFY
  freeShippingAt: 999,
  giftAt: 1499,
  shippingFee: 79,
  codFee: 49,
  /* Premium positioning: no public discounting. WELCOME is the newsletter
     welcome gift (complimentary shipping). Other codes are for partners /
     concierge use only and are never advertised on the site. */
  coupons: {
    WELCOME: { type: "freeship", value: 0, label: "Complimentary shipping on your first order" },
    KIRAFIRST10: { type: "pct", value: 10, label: "Partner code" },
  } as Record<string, Coupon>,
};

/* ---------------------------------------------------------------------------
   PROOF POINTS — a claim is only shown when its flag is true.
   ⚠ Set a flag to true ONLY when you hold the supporting document.
   --------------------------------------------------------------------------- */
export const CLAIMS = {
  gmp: true,                 // VERIFY: manufacturer's GMP certificate on file
  dermatologistTested: true, // VERIFY: dermatologist test report + patch-test protocol on file
  crueltyFree: false,        // set true ONLY with certification (e.g. PETA / Leaping Bunny)
  organicCertified: false,   // set true ONLY with an organic certificate (e.g. NPOP / COSMOS)
};

export type ProofIcon = "leaf" | "shield" | "drop" | "heart" | "list";
export const PROOF_POINTS: { icon: ProofIcon; title: string; text: string }[] = [
  { icon: "leaf" as const, title: "Traceable sourcing", text: "Every botanical named, with its origin", show: true },
  { icon: "shield" as const, title: "GMP manufacturing", text: "Made in a GMP-compliant facility", show: CLAIMS.gmp },
  { icon: "drop" as const, title: "Dermatologist-tested", text: "With a patch-test protocol", show: CLAIMS.dermatologistTested },
  { icon: "heart" as const, title: "Cruelty-free", text: "Certified — never tested on animals", show: CLAIMS.crueltyFree },
  { icon: "list" as const, title: "Transparent formulas", text: "Short, fully disclosed ingredient lists", show: true },
].filter((p) => p.show).slice(0, 4).map(({ icon, title, text }) => ({ icon, title, text }));

/** Footnote used on ingredient lists — never says "certified" unless it is. */
export const ORGANIC_NOTE = CLAIMS.organicCertified ? "*Certified organic" : "*From organic farming";

export const whatsappUrl = (text = "Hi Kira Organics, I'd like help choosing a ritual.") =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

export const STAGES: Record<StageKey, { name: string; line: string; tone: string }> = {
  body: { name: "Body Care", line: "Personal care massage oils", tone: "#F0E0D0" },
};
export const isStage = (s: unknown): s is StageKey => typeof s === "string" && s in STAGES;

export const PRODUCTS: Product[] = [
  {
    id: "nabhi-oil",
    name: "Nabhi Kund Oil",
    sub: "Women's Night Ritual",
    brand: "Kira Organics",
    stage: "body",
    tags: ["new", "bestseller", "signature"],
    visible: true,
    art: { type: "dropper", glass: "#5C3317", cap: "#1A1A1A", tone: "#EDE0D0", short: "Nabhi Kund", kind: "Navel Care Oil", size: "50 ml", collar: "#C9A227" },
    // VERIFY — set final MRP before enabling purchase (price 0 keeps ATC disabled)
    variants: [
      { name: "Single Bottle", size: "50 ml", qtyBottles: 1, volumeMl: 50, sku: "NKO-50-1", price: 0, mrp: 0, stock: 50, image: "/img/products/nabhi-oil/hero.jpg" },
    ],
    rating: 0,
    reviews: 0,
    images: [
      { src: "/img/products/nabhi-oil/hero.jpg", alt: "Kira Organics Nabhi Kund Oil 50 ml amber dropper bottle and carton with botanicals" },
    ],
    seo: {
      title: "Nabhi Kund Oil 50ml | Women's Night Ritual",
      description: "Nabhi Kund Oil by Kira Organics — botanical navel care oil for a women's night ritual. Blend of 19 natural ingredients. Net vol. 50 ml.",
      keywords: "Nabhi Kund Oil, botanical navel care oil, women's night ritual, Kira Organics, 50ml",
    },
    overview: "Nabhi Kund Oil is a botanical navel care oil for a quiet women's night ritual. Warm a few drops and massage gently around the navel as part of an evening self-care routine. For external use only — not for internal use or any medical condition.",
    features: [
      "Botanical navel care oil for a women's night ritual",
      "Blend of 19 natural ingredients",
      "Packaging highlights: digestive support, joint care, skin glow",
      "Amber glass dropper with gold collar",
      "Net vol. 50 ml with matching carton",
    ],
    concerns: ["Navel massage ritual", "Evening self-care", "Skin glow"],
    benefits: [
      "Designed for a women's night nabhi ritual",
      "Blend of 19 natural ingredients",
      "Dropper bottle for measured application",
      "50 ml amber glass with gold collar and carton",
    ],
    highlights: [
      { title: "Digestive support*", text: "Traditional nabhi massage as part of an evening ritual (*personal-care use — not a medicine)." },
      { title: "Joint care*", text: "Warm oil massage around the navel area (*topical ritual only)." },
      { title: "Skin glow", text: "Leaves the application area feeling soft and cared for." },
    ],
    forWhom: "For women seeking a botanical navel care oil as part of an evening self-care ritual. For external use only.",
    packaging: "50 ml amber glass dropper bottle with a gold collar and black bulb, presented in a deep brown carton with gold floral detailing and the Kira Organics wordmark.",
    specs: [
      { label: "Brand", value: "Kira Organics" },
      { label: "Product name", value: "Nabhi Kund Oil" },
      { label: "Line", value: "Women's Night Ritual" },
      { label: "Category", value: "Personal Care / Botanical Navel Care Oil" },
      { label: "Net volume", value: "50 ml" },
      { label: "Form", value: "External-use oil" },
      { label: "Packaging", value: "Amber glass dropper bottle + carton" },
      { label: "Blend", value: "19 natural ingredients (as marketed)" },
    ],
    hero: [
      { name: "Kalonji", origin: "Seed", note: "Traditional botanical in the night ritual blend." },
      { name: "Sweet Almond", origin: "Carrier", note: "Lightweight conditioning oil." },
      { name: "Olive", origin: "Carrier", note: "Softening plant oil." },
      { name: "Castor", origin: "Carrier", note: "Rich base for massage feel." },
    ],
    ingredients: [
      { name: "Castor oil", inci: "Ricinus Communis Seed Oil", role: "Rich massage base" },
      { name: "Kalonji oil", inci: "Nigella Sativa Seed Oil", role: "Traditional botanical oil" },
      { name: "Coconut oil", inci: "Cocos Nucifera Oil", role: "Conditioning carrier" },
      { name: "Olive oil", inci: "Olea Europaea Fruit Oil", role: "Softening plant oil" },
      { name: "Almond oil", inci: "Prunus Amygdalus Dulcis Oil", role: "Lightweight conditioning" },
      { name: "Camphor oil", inci: "Cinnamomum Camphora Oil", role: "Aromatic botanical oil in the blend" },
      { name: "Haritaki oil", inci: "Terminalia Chebula Fruit Oil", role: "Ayurvedic heritage botanical oil" },
    ],
    ingredientsPending: [], // VERIFY — remaining names from the marketed 19-ingredient blend
    ritual: "Apply a few drops to the navel. Gently massage about 0.5 inch around the navel. Best as a quiet night-time ritual. For external use only.",
    inci: "Ricinus Communis (Castor) Seed Oil, Nigella Sativa (Kalonji) Seed Oil, Cocos Nucifera (Coconut) Oil, Olea Europaea (Olive) Fruit Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Cinnamomum Camphora (Camphor) Oil, Terminalia Chebula (Haritaki) Fruit Oil. Full 19-ingredient list: VERIFY against packaging.",
    safety: "For external use only. Patch test on the inner arm 24 hours before first use. Avoid broken or irritated skin and contact with eyes. Contains almond (tree-nut) oil and camphor oil. Keep out of reach of children. Consult your doctor before use if pregnant, breastfeeding, or managing a medical or skin condition. Discontinue use if irritation occurs. This is a cosmetic / personal-care oil for topical massage — not a medicine.",
    faq: [
      ["What is Nabhi Kund Oil?", "Nabhi Kund Oil is a botanical navel care oil from Kira Organics for a women's night ritual. It is for topical use only."],
      ["What is the bottle size?", "Net vol. 50 ml amber glass dropper bottle, presented with a matching carton."],
      ["How should it be applied?", "Apply a few drops to the navel and gently massage about 0.5 inch around the navel. Best as a night-time ritual. Always follow the directions on your bottle."],
      ["What does the blend contain?", "The packaging markets a blend of 19 natural ingredients. Seven oils currently disclosed on this page; the remaining names will be listed once verified against packaging."],
      ["Is it for external use?", "Yes. Nabhi Kund Oil is for external use only. Do not ingest."],
      ["What precautions should customers follow?", "Patch test before first use. Avoid eyes and broken skin. Contains almond and camphor oils. Keep away from children. Seek medical advice before use if pregnant, breastfeeding, or managing a medical or skin condition."],
    ],
  },
  {
    id: "daily-ritual-body-oil",
    name: "Daily Ritual Body Oil",
    sub: "Skin Nourishment & Glow",
    brand: "Kira Organics",
    stage: "body",
    tags: ["new"],
    visible: true,
    art: { type: "dropper", glass: "#2D3E2F", cap: "#1A1A1A", tone: "#E8EFE6", short: "Daily Ritual", kind: "Body Oil", size: "100 ml", collar: "#D4AF37" },
    // VERIFY — set final MRP before enabling purchase
    variants: [
      { name: "Single Bottle", size: "100 ml", qtyBottles: 1, volumeMl: 100, sku: "DRB-100-1", price: 0, mrp: 0, stock: 40, image: "/img/products/daily-ritual-body-oil/hero.jpg" },
    ],
    rating: 0,
    reviews: 0,
    images: [
      { src: "/img/products/daily-ritual-body-oil/hero.jpg", alt: "Kira Organics Daily Ritual Body Oil 100 ml amber dropper bottle with almonds, olives and coconut" },
    ],
    seo: {
      title: "Daily Ritual Body Oil 100ml | Skin Nourishment & Glow",
      description: "Daily Ritual Body Oil by Kira Organics — 100% natural oils for deep nourishment, natural glow and a light, non-greasy feel. Net vol. 100 ml.",
      keywords: "Daily Ritual Body Oil, skin nourishment, glow, natural oils, Kira Organics, 100ml",
    },
    overview: "Daily Ritual Body Oil is a 100% natural oils blend for everyday skin nourishment and glow. Warm a few drops between your palms and massage into damp skin after bathing for a soft, healthy-looking finish. For external use only.",
    features: [
      "100% natural oils",
      "Deep nourishment for everyday skin care",
      "Supports a natural, healthy-looking glow",
      "Light & non-greasy feel",
      "Amber glass dropper · Net vol. 100 ml",
    ],
    concerns: ["Daily body care", "Skin nourishment", "Glow", "Skin texture"],
    benefits: [
      "Deep nourishment from a daily oil ritual",
      "Supports a natural glow",
      "Helps improve the look of skin texture",
      "Light, non-greasy finish",
    ],
    highlights: [
      { title: "Deep nourishment", text: "A simple oil step after bathing to condition and soften skin." },
      { title: "Natural glow", text: "Leaves skin looking soft and softly luminous." },
      { title: "Improves skin texture", text: "Regular massage supports a smoother-looking finish." },
      { title: "Light & non-greasy", text: "Absorbs with a comfortable, everyday feel." },
    ],
    forWhom: "For anyone seeking a gentle, everyday body oil for skin nourishment and glow. For external use only.",
    packaging: "100 ml amber glass dropper bottle with a gold collar and black bulb, forest-green label with gold botanical detailing.",
    specs: [
      { label: "Brand", value: "Kira Organics" },
      { label: "Product name", value: "Daily Ritual Body Oil" },
      { label: "Category", value: "Personal Care / Body Oil" },
      { label: "Net volume", value: "100 ml" },
      { label: "Form", value: "External-use body oil" },
      { label: "Claim", value: "100% natural oils" },
      { label: "Packaging", value: "Amber glass dropper bottle" },
    ],
    hero: [
      { name: "Sweet Almond", origin: "Carrier", note: "Lightweight conditioning oil." },
      { name: "Olive", origin: "Carrier", note: "Softening plant oil." },
      { name: "Coconut", origin: "Carrier", note: "Familiar nourishing oil." },
      { name: "Vitamin E", origin: "Antioxidant", note: "Helps protect the oil blend." },
    ],
    // VERIFY — replace with final manufacturer formula
    ingredients: [
      { name: "Sweet almond oil", inci: "Prunus Amygdalus Dulcis Oil", role: "Lightweight conditioning" },
      { name: "Olive oil", inci: "Olea Europaea Fruit Oil", role: "Softening plant oil" },
      { name: "Coconut oil", inci: "Cocos Nucifera Oil", role: "Nourishing carrier" },
      { name: "Vitamin E", inci: "Tocopherol", role: "Antioxidant for the blend" },
    ],
    ingredientsPending: [],
    ritual: "After bathing, while skin is still slightly damp, warm 4–6 drops between your palms and massage over arms, legs and torso until absorbed. Use daily as part of your morning or evening body-care ritual. For external use only.",
    inci: "Prunus Amygdalus Dulcis (Sweet Almond) Oil, Olea Europaea (Olive) Fruit Oil, Cocos Nucifera (Coconut) Oil, Tocopherol. Full ingredient list: VERIFY against final packaging.",
    safety: "For external use only. Patch test on the inner arm 24 hours before first use. Avoid broken or irritated skin and contact with eyes. Contains almond (tree-nut) oil. Keep out of reach of children. Consult your doctor before use if pregnant, breastfeeding, or managing a medical or skin condition. Discontinue use if irritation occurs. This is a cosmetic / personal-care oil — not a medicine.",
    faq: [
      ["What is Daily Ritual Body Oil?", "It is a 100% natural oils body oil from Kira Organics for everyday skin nourishment and glow. For topical use only."],
      ["When should I apply it?", "After bathing, on slightly damp skin, as part of your daily body-care ritual."],
      ["Is it for external use?", "Yes. For external use only. Do not ingest."],
      ["Does it feel heavy?", "It is formulated to feel light and non-greasy. Start with a few drops and add more if needed."],
    ],
  },
  {
    id: "postpartum-belly-oil",
    name: "Postpartum Belly Oil",
    sub: "Nourishing Care for New Mothers",
    brand: "Kira Organics",
    stage: "body",
    tags: ["new"],
    visible: true,
    art: { type: "dropper", glass: "#6B3A4A", cap: "#1A1A1A", tone: "#F3E6EC", short: "Postpartum", kind: "Belly Oil", size: "100 ml", collar: "#C9A227" },
    // VERIFY — set final MRP before enabling purchase
    variants: [
      { name: "Single Bottle", size: "100 ml", qtyBottles: 1, volumeMl: 100, sku: "PBO-100-1", price: 0, mrp: 0, stock: 35, image: "/img/products/postpartum-belly-oil/hero.jpg" },
    ],
    rating: 0,
    reviews: 0,
    images: [
      { src: "/img/products/postpartum-belly-oil/hero.jpg", alt: "Kira Organics Postpartum Belly Oil 100 ml amber dropper bottle with pink lily and soft nursery props" },
    ],
    seo: {
      title: "Postpartum Belly Oil 100ml | Nourishing Care for New Mothers",
      description: "Postpartum Belly Oil by Kira Organics — restore, tone and nourish. 100% natural oils for new mothers. Net vol. 100 ml.",
      keywords: "Postpartum Belly Oil, new mothers, belly oil, skin elasticity, Kira Organics, 100ml",
    },
    overview: "Postpartum Belly Oil is a 100% natural oils blend for new mothers — restore, tone and nourish as part of a gentle belly massage ritual. Warm a few drops between your palms and massage over the abdomen in soft circles. For external use only — not a medicine, and not a substitute for medical advice.",
    features: [
      "Nourishing care for new mothers",
      "Supports the look of skin elasticity",
      "Helps keep postpartum belly skin feeling soft and supple",
      "Deep nourishment · Restore · Tone · Nourish",
      "100% natural oils · Net vol. 100 ml",
    ],
    concerns: ["Postpartum care", "Belly massage", "Supple skin", "Skin elasticity"],
    benefits: [
      "Supports the look of skin elasticity",
      "Helps keep postpartum belly skin feeling soft and supple",
      "Deep nourishment for postpartum belly care",
      "100% natural oils in amber glass",
    ],
    highlights: [
      { title: "Supports skin elasticity", text: "Regular gentle massage with oil to keep skin feeling soft and cared for." },
      { title: "Care for a changing belly", text: "Nourishes postpartum belly skin so it feels soft and supple." },
      { title: "Deep nourishment", text: "A rich botanical oil step for the postpartum chapter." },
    ],
    forWhom: "For new mothers seeking a gentle, nourishing oil for an external postpartum belly massage ritual. Always check with your doctor before use while breastfeeding or recovering from birth.",
    packaging: "100 ml amber glass dropper bottle with a gold collar and black bulb, mauve label with gold lily illustration and mother-and-child icon.",
    specs: [
      { label: "Brand", value: "Kira Organics" },
      { label: "Product name", value: "Postpartum Belly Oil" },
      { label: "Category", value: "Personal Care / Body Massage Oil" },
      { label: "Net volume", value: "100 ml" },
      { label: "Form", value: "External-use oil" },
      { label: "Claim", value: "100% natural oils · Restore · Tone · Nourish" },
      { label: "Packaging", value: "Amber glass dropper bottle" },
    ],
    hero: [
      { name: "Sweet Almond", origin: "Carrier", note: "Softening plant oil." },
      { name: "Sesame", origin: "Carrier", note: "Warm Ayurvedic massage base." },
      { name: "Castor", origin: "Carrier", note: "Rich feel for massage." },
      { name: "Vitamin E", origin: "Antioxidant", note: "Helps protect the oil blend." },
    ],
    // VERIFY — replace with final manufacturer formula
    ingredients: [
      { name: "Sweet almond oil", inci: "Prunus Amygdalus Dulcis Oil", role: "Softening plant oil" },
      { name: "Sesame oil", inci: "Sesamum Indicum Seed Oil", role: "Nourishing massage base" },
      { name: "Castor oil", inci: "Ricinus Communis Seed Oil", role: "Rich massage feel" },
      { name: "Vitamin E", inci: "Tocopherol", role: "Antioxidant for the blend" },
    ],
    ingredientsPending: [],
    ritual: "Warm 4–6 drops between your palms. Massage gently over the abdomen in soft circular motions. Use once or twice daily as a calm self-care ritual. For external use only. Seek your doctor's advice before use while breastfeeding or recovering from birth.",
    inci: "Prunus Amygdalus Dulcis (Sweet Almond) Oil, Sesamum Indicum (Sesame) Seed Oil, Ricinus Communis (Castor) Seed Oil, Tocopherol. Full ingredient list: VERIFY against final packaging.",
    safety: "For external use only. Patch test on the inner arm 24 hours before first use. Avoid broken, recovering, or irritated skin (including fresh C-section scars unless cleared by your doctor) and contact with eyes. Contains almond (tree-nut) oil. Keep out of reach of children. Consult your doctor before use if breastfeeding or managing a medical or skin condition. Discontinue use if irritation occurs. This is a cosmetic / personal-care oil for topical massage — not a medicine.",
    faq: [
      ["What is Postpartum Belly Oil?", "It is a nourishing belly oil from Kira Organics for new mothers — restore, tone and nourish as a gentle external massage ritual. For topical use only."],
      ["Can I use it while breastfeeding?", "Ask your doctor before use while breastfeeding or recovering from birth. This product is a personal-care oil, not a medicine."],
      ["How should it be applied?", "Warm a few drops between your palms and massage gently over the abdomen in soft circles. For external use only."],
      ["Is it for external use?", "Yes. For external use only. Do not ingest."],
    ],
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
export const getProduct = (id: string): Product | undefined => PRODUCT_MAP[id];

/** Products shown in shop / cards / search. */
export const catalogProducts = () => PRODUCTS.filter((p) => p.visible !== false);

/** Complementary product shown as "Pairs beautifully with" on product pages. */
export const PAIRS: Record<string, string> = {
  "nabhi-oil": "daily-ritual-body-oil",
  "daily-ritual-body-oil": "nabhi-oil",
  "postpartum-belly-oil": "daily-ritual-body-oil",
};

/* Testimonials — VERIFY: placeholders. Replace with real reviews (with consent) or remove. */
export const REVIEWS: { name: string; city: string; product: string; text: string; stars: number }[] = [];

export const FAQ: [string, string][] = [
  ["How long does delivery take?", "Metro cities: 1–3 working days. Rest of India: 3–6 working days. Enter your PIN code on any product page for an estimate."],
  ["Is Cash on Delivery available?", "Yes, on most PIN codes across India, for a small handling fee of ₹49."],
  ["What is your return policy?", "Unopened products can be returned within 7 days of delivery. If anything arrives damaged, WhatsApp us a photo within 48 hours and we'll replace it."],
];
