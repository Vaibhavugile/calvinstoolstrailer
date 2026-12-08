// Calvin's Tools 2026 sales catalog — centralized source of truth.
// Prices and specifications below are transcribed from the supplied 2026 Catalog & Price List.

export const saleTrailers = [
  {
    id: "cd-12", slug: "cd-12-coffee-drinks", name: "CD-12 Coffee & Drinks",
    category: "ALL-ELECTRIC · FOOD & DRINKS", condition: "CONCEPT · BUILT TO ORDER", size: 12,
    buildReady: 23900, turnkey: 31900, image: "/Images/coffee.jpg",
    gallery: ["/Images/coffee.jpg", "/Images/truck5.jpg"],
    description: "A compact all-electric trailer for espresso, smoothies, boba and beverage service. 12 ft body, designed for 1–2 staff.",
    tags: ["120V espresso machine and grinder", "Commercial blender", "Ice machine", "Undercounter refrigerator", "Glass-door merchandiser", "Water filtration and softener"],
    specs: [["Model", "CD-12"], ["Body length", "12 ft"], ["Power", "All-electric · 120V equipment"], ["Hood", "No hood required for listed all-electric setup"], ["Crew", "1–2 staff"], ["Build status", "Concept · built to order"]],
    floorPlan: "/Images/coffee.jpg",
  },
  {
    id: "si-14", slug: "si-14-sweets-ice", name: "SI-14 Sweets & Ice",
    category: "ALL-ELECTRIC · FOOD & DESSERTS", condition: "CONCEPT · BUILT TO ORDER", size: 14,
    buildReady: 26900, turnkey: 33900, image: "/Images/icecream.jpg",
    gallery: ["/Images/icecream.jpg", "/Images/truck4.jpg"],
    description: "An all-electric sweets and dessert trailer for ice cream, shaved ice and frozen treats. 14 ft body, designed for 2–3 staff.",
    tags: ["120V soft-serve machine", "8-flavor dipping cabinet", "Chest freezer", "Shaved ice machine", "Refrigerated topping table", "Undercounter refrigerator"],
    specs: [["Model", "SI-14"], ["Body length", "14 ft"], ["Power", "All-electric · 120V equipment"], ["Hood", "No hood required for listed all-electric setup"], ["Crew", "2–3 staff"], ["Build status", "Concept · built to order"]],
    floorPlan: "/Images/icecream.jpg",
  },
  {
    id: "ap-14", slug: "ap-14-all-purpose-compact", name: "AP-14 All-Purpose Compact",
    category: "FOOD & CONCESSION", condition: "CONCEPT · BUILT TO ORDER", size: 14,
    buildReady: 30900, turnkey: 36900, image: "/Images/foodtrailer.jpg",
    gallery: ["/Images/foodtrailer.jpg", "/Images/truck4.jpg"],
    description: "A compact all-purpose food trailer for burgers, fries and sandwiches, with a 7 ft hood.",
    tags: ["48 in gas griddle", "2 gas fryers · 40 lb each", "48 in refrigerated salad prep table", "Heat-pump mini-split · A/C and heat", "Solar 4G Wi-Fi", "Smart cage padlocks", "Menu TV mount"],
    specs: [["Model", "AP-14"], ["Body length", "14 ft"], ["Hood", "7 ft"], ["Turnkey kitchen", "48 in griddle, two 40 lb fryers, refrigerated prep table"], ["Climate", "Heat-pump mini-split · A/C and heat"], ["Build status", "Concept · built to order"]],
    floorPlan: "/Images/foodtrailer.jpg",
  },
  {
    id: "ap-16", slug: "ap-16-all-purpose", name: "AP-16 All-Purpose Food Trailer",
    category: "FOOD & CONCESSION", condition: "CONCEPT · BUILT TO ORDER", size: 16.4,
    buildReady: 33900, turnkey: 39900, image: "/Images/truck3.jpeg",
    gallery: ["/Images/truck3.jpeg", "/Images/truck1.jpeg", "/Images/foodtrailer.jpg"],
    description: "The most popular all-purpose layout for burgers, wings, fries and breakfast. 16.4 ft body, designed for 2–3 staff.",
    tags: ["36 in gas griddle", "2 gas fryers · 40 lb each", "24 in 4-burner gas range", "48 in refrigerated prep table", "4-door upright refrigerator / freezer", "8 ft hood with UL 300 suppression"],
    specs: [["Model", "AP-16"], ["Body", "16.4 × 7.15 × 6.9 ft"], ["Overall length", "About 21 ft with tongue"], ["Axles", "2 × 6,000 lb · 12 in electric brakes"], ["GVWR", "12,000 lb"], ["Hood", "8 ft · UL-listed fan · UL 300 suppression"], ["Power", "50A 120/240V"], ["Gas", "4 spare manifold ports · cage for 2 × 100 lb"], ["A/C", "12,000 BTU mini-split"], ["Crew", "2–3 people"]],
    floorPlan: "/Images/truck3.jpeg",
  },
  {
    id: "bbq-18", slug: "bbq-18-smokehouse", name: "BBQ-18 Smokehouse",
    category: "BBQ · FOOD & CONCESSION", condition: "CONCEPT · BUILT TO ORDER", size: 18,
    buildReady: 35900, turnkey: 46900, image: "/Images/bbq.jpg",
    gallery: ["/Images/bbq.jpg", "/Images/truck2.jpeg"],
    description: "A BBQ smokehouse with a 10 ft kitchen and 8 ft rear porch. Designed for daily BBQ service from a fixed pitch.",
    tags: ["Gravity-fed smoker", "36 in charcoal grill", "4-burner range", "Fryer", "Holding cabinet", "Steam table", "Prep table", "Reach-in refrigerator"],
    specs: [["Model", "BBQ-18"], ["Layout", "10 ft kitchen + 8 ft porch"], ["Turnkey kitchen", "Smoker, charcoal grill, range, fryer and holding equipment"], ["Smoker location", "Rear porch outside the kitchen hood"], ["Build status", "Concept · built to order"]],
    floorPlan: "/Images/bbq.jpg",
  },
  {
    id: "bbq-22", slug: "bbq-22-smokehouse-xl", name: "BBQ-22 Smokehouse XL",
    category: "BBQ · FOOD & CONCESSION", condition: "CONCEPT · BUILT TO ORDER", size: 22,
    buildReady: 39900, turnkey: 54900, image: "/Images/truck2.jpeg",
    gallery: ["/Images/truck2.jpeg", "/Images/bbq.jpg"],
    description: "A larger BBQ and catering trailer with a 14 ft kitchen, 8 ft porch and two serving windows for festivals and large events.",
    tags: ["Two smokers", "Charcoal grill", "Range", "2 fryers", "Holding cabinet", "Steam table", "Prep table", "4-door refrigerator / freezer"],
    specs: [["Model", "BBQ-22"], ["Layout", "14 ft kitchen + 8 ft porch"], ["Axles", "2 × 7,000 lb"], ["Serving", "Two serving windows"], ["Turnkey kitchen", "Two smokers, grill, range and two fryers"], ["Build status", "Concept · built to order"]],
    floorPlan: "/Images/truck2.jpeg",
  },
];


// Model-specific catalog fields transcribed from pages 3–6 of the 2026 sales PDF.
const MODEL_CATALOG_DETAILS = {
  "cd-12": {
    bestFor: "Espresso, smoothies, boba and beverages", bodyDescription: "12 ft body · all-electric", crew: "1–2 staff",
    turnkeyEquipment: ["120V espresso machine and grinder", "Commercial blender", "Ice machine", "Undercounter refrigerator", "Glass-door merchandiser", "Water filtration and softener"],
    addOns: [{ name: "Boba module", price: 1690 }, { name: "Second window", price: 690 }],
  },
  "si-14": {
    bestFor: "Ice cream, shaved ice and desserts", bodyDescription: "14 ft body · all-electric", crew: "2–3 staff",
    turnkeyEquipment: ["120V soft-serve machine", "8-flavor dipping cabinet", "Chest freezer", "Shaved ice machine", "Refrigerated topping table", "Undercounter refrigerator"],
    addOns: [{ name: "Churro module with hood", price: 7900 }],
  },
  "ap-14": {
    bestFor: "Burgers, fries and sandwiches", bodyDescription: "14 ft body · 7 ft hood", crew: "Not specified in catalog",
    turnkeyEquipment: ["48 in gas griddle", "2 gas fryers · 40 lb each", "48 in refrigerated salad prep table", "Heat-pump mini-split · A/C and heat", "Solar 4G Wi-Fi", "Smart cage padlocks · set of 3", "Menu TV mount"],
    addOns: [{ name: "Al pastor vertical broiler", price: 1490 }, { name: "Extra fryer", price: 1190 }],
  },
  "ap-16": {
    bestFor: "Burgers, fried food and breakfast", bodyDescription: "16.4 ft body · 8 ft hood", crew: "2–3 people",
    turnkeyEquipment: ["36 in gas griddle", "2 gas fryers · 40 lb each", "24 in 4-burner gas range", "48 in refrigerated prep table", "4-door upright refrigerator / freezer", "Spare gas ports and counter cut-out for one more appliance"],
    dimensions: "16.4 × 7.15 × 6.9 ft", overallLength: "About 21 ft with tongue", axles: "2 × 6,000 lb · 12 in electric brakes", gvwr: "12,000 lb", hood: "8 ft · UL-listed fan · UL 300 suppression", power: "50A 120/240V · all equipment 120V", gas: "Manifold with 4 spare ports · cage for 2 × 100 lb", airConditioning: "12,000 BTU mini-split",
    addOns: [{ name: "Roof LED sign", price: 1490 }, { name: "Generator", from: 1290 }, { name: "Digital menu screen", price: 1990 }],
  },
  "bbq-18": {
    bestFor: "Smoked meats and daily BBQ service", bodyDescription: "10 ft kitchen + 8 ft porch", crew: "Not specified in catalog",
    turnkeyEquipment: ["Gravity-fed smoker", "36 in charcoal grill", "4-burner range", "Fryer", "Holding cabinet", "Steam table", "Prep table", "Reach-in refrigerator"],
    note: "Charcoal smoker sits outside the hood and its UL 300 system; local fire authority confirms clearances.",
  },
  "bbq-22": {
    bestFor: "Catering, festivals and big events", bodyDescription: "14 ft kitchen + 8 ft porch", crew: "Not specified in catalog",
    turnkeyEquipment: ["2 smokers", "Charcoal grill", "Range", "2 fryers", "Holding cabinet", "Steam table", "Prep table", "4-door refrigerator / freezer"],
    axles: "2 × 7,000 lb", servingWindows: 2, addOns: [{ name: "Folding porch canopy", from: 1490 }],
    note: "Charcoal smokers sit outside the hood and its UL 300 system; local fire authority confirms clearances.",
  },
};

saleTrailers.forEach((trailer) => Object.assign(trailer, MODEL_CATALOG_DETAILS[trailer.id] || {}));

const TYPE_BY_ID = {
  "cd-12": "coffee",
  "si-14": "ice-cream",
  "ap-14": "all-purpose",
  "ap-16": "all-purpose",
  "bbq-18": "bbq",
  "bbq-22": "bbq",
};

export const saleTrailerCards = saleTrailers.map((trailer) => ({
  ...trailer,
  category: "food",
  type: TYPE_BY_ID[trailer.id] || "food",
  condition: "new",
  conditionLabel: trailer.condition,
  sizeLabel: trailer.id === "ap-16" ? "16.4 FT" : undefined,
  tags: trailer.tags,
}));

export const standardTrailers = saleTrailers.map((trailer) => ({
  size: `${trailer.size} ft`,
  name: trailer.name,
  use: trailer.description,
  image: trailer.image,
  prices: `$${trailer.buildReady.toLocaleString("en-US")} Build-Ready · $${trailer.turnkey.toLocaleString("en-US")} Turnkey`,
  slug: trailer.slug,
}));

// Shared catalog information from pages 2–8. These are kept as data for future updates.
export const salesCatalog = {
  year: 2026,
  currency: "USD",
  location: "Atlanta, Georgia",
  quoteResponse: "Floor plan and written price within 48 hours",
  validity: "Prices valid through December 31, 2026",
  status: "All six base models are concept designs, built to order. If a unit is in stock, its VIN and equipment are confirmed in writing.",
  commonSpecifications: {
    bodyWidth: "7.15 ft",
    axles: "Tandem axles with electric brakes",
    documentation: ["VIN and title documents", "Wiring diagrams", "Plumbing diagrams", "Gas diagrams", "Equipment manuals", "Photo inspection report"],
    cookingTrailerStandards: ["Stainless hood with baffle filters, grease cup and UL-listed exhaust fan", "Factory-installed UL 300 wet fire-suppression system", "Class K extinguisher", "NSF 3-compartment sink", "Separate hand sink", "10-gallon water heater", "Fresh- and gray-water tanks", "50A 120/240V inlet", "Labeled breaker panel", "All-copper wiring", "GFCI outlets", "Welded generator and propane cages with lock points", "Smart door lock", "Stainless walls and ceiling", "Sealed seams", "Anti-slip aluminum floor", "A/C included"],
    approvalNote: "Final approval rests with the local health and fire authority.",
  },
  pricingExclusions: ["Sales tax", "Title and registration", "Generator", "Propane", "Delivery"],
  customBuild: { sizes: "10–24 ft", drawingRevisions: "Included", estimatedBuildTime: "About 4–5 months from approved drawings", deposit: "50% to start, including a $2,000 non-refundable design fee; remaining 50% before delivery" },
  purchaseProcess: [
    { step: 1, title: "Tell us your menu", detail: "Complete the quote form or message the team; we suggest the right model." },
    { step: 2, title: "Drawings and quote", detail: "A floor plan and written price within 48 hours; revise until approved." },
    { step: 3, title: "Reserve or build", detail: "A 50% deposit starts a custom build or holds an in-stock unit." },
    { step: 4, title: "Handover", detail: "Pick up in Atlanta or arrange delivery; receive a walk-through." },
  ],
  paymentTerms: { inStock: "50% deposit reserves the unit; balance before pickup or delivery.", customBuild: "50% to start, including $2,000 non-refundable design fee; 50% before delivery.", methods: ["Card", "Bank transfer"], financing: "Financing options available, subject to approval." },
  upgrades: {
    powerAndPropane: [
      { name: "8,000 W dual-fuel inverter generator", price: 1290 },
      { name: "11,250 W dual-fuel inverter generator", price: 2050 },
      { name: "100 lb propane cylinder, filled", price: 590 },
    ],
    cooking: [
      { name: "Extra 40 lb gas fryer", price: 1190 }, { name: "24 in gas charbroiler", price: 890 },
      { name: "36 in griddle", price: 880 }, { name: "48 in griddle", price: 1560 },
      { name: "Griddle upgrade, 36 in to 48 in", price: 680 }, { name: "Al pastor vertical broiler (AP-14)", price: 1490 }, { name: "Microwave with bracket", price: 390 },
    ],
    brandingAndScreens: [
      { name: "Roof LED OPEN sign with electric lift", price: 1490 }, { name: "43 in outdoor digital menu screen (IP65)", price: 1990 },
      { name: "43 in interior menu TV with mount", price: 390 }, { name: "Logo and lettering only", from: 595 },
      { name: "Partial vinyl wrap", from: 1495 }, { name: "Full vinyl wrap up to 14 ft", price: 2995 },
      { name: "Full vinyl wrap up to 18 ft", price: 3995 }, { name: "Full vinyl wrap up to 22 ft", price: 4995 },
      { name: "Custom graphic design", min: 350, max: 800 },
    ],
    holdingAndRefrigeration: [
      { name: "10-shelf food warmer cabinet", price: 1490 }, { name: "Glass-door beverage display cooler", price: 990 },
      { name: "2-door upright refrigerator / freezer", price: 2290 },
    ],
    smartAndSecurity: [
      { name: "Solar 4G Wi-Fi system", price: 390 }, { name: "Solar GPS tracker with SIM", price: 100 },
      { name: "Smart padlocks for cages, set of 3", price: 190 },
    ],
    body: [
      { name: "Extra serving window, per 1 m", price: 690 }, { name: "Starry-sky window cover lighting", price: 490 },
      { name: "Sliding doors under counters", price: 990 }, { name: "Hood extension, per 1 m", from: 990 },
      { name: "Folding porch canopy (BBQ models)", from: 1490 },
    ],
    services: [
      { name: "Layout drawings and revisions", price: 0, label: "Included" }, { name: "Pickup at Atlanta lot", price: 0, label: "Free" },
      { name: "Delivery, per round-trip mile from Atlanta", price: 3.5, minimum: 150 },
    ],
  },
};

export default saleTrailers;

// Full source-of-truth transcription of the supplied 8-page 2026 Sales Catalog.
// This supplements the compatibility exports above without removing existing fields.
export const salesCatalogDetails = {
  source: {
    document: "Calvin's Tools 2026 Catalog & Price List",
    pagesReviewed: 8,
    tagline: "Rent · Buy · Build",
    location: "Food trailers · Atlanta, Georgia",
    coverCopy: ["Built to pass inspection.", "Priced to get you open."],
    offer: "Six base models from 12 to 22 ft. Choose a Build-Ready shell for your own equipment, or a Turnkey trailer that is ready to cook.",
    startingPrices: { buildReady: 23900, turnkey: 31900 },
    contact: { phone: "+1 770-746-4733", email: "info@calvinstools.com", languageNote: "Hablamos español" },
  },
  buyingPackages: {
    buildReady: {
      name: "Build-Ready",
      includes: ["Body", "Sinks", "Plumbing", "Water heater", "50A electrical", "A/C"],
      cookingModelExtras: ["Hood", "UL 300 fire suppression"],
      summary: "You add your own appliances.",
    },
    turnkey: {
      name: "Turnkey",
      includes: ["Everything in Build-Ready", "The full equipment package listed on each model page"],
      summary: "Hook up power and propane and start cooking.",
    },
  },
  allTrailerFeatures: [
    { title: "Exhaust hood", detail: "Stainless hood with baffle filters, grease cup and a UL-listed exhaust fan." },
    { title: "Fire suppression", detail: "UL 300 wet system installed at the factory, plus a Class K extinguisher." },
    { title: "Sinks and water", detail: "NSF 3-compartment sink, separate hand sink, 10 gal water heater, fresh and gray tanks." },
    { title: "Power", detail: "50A 120/240V inlet, labeled breaker panel, all-copper wiring, GFCI outlets." },
    { title: "Cages and security", detail: "Welded generator and propane cages with lock points, smart door lock." },
    { title: "Stainless kitchen", detail: "Stainless walls and ceiling, sealed seams, anti-slip aluminum floor, A/C included." },
  ],
  documentationIncluded: [
    "VIN and title documents", "Wiring diagrams", "Plumbing diagrams", "Gas diagrams", "Equipment manuals", "Photo inspection report",
  ],
  modelNotes: {
    "cd-12": {
      section: "All-electric · no hood needed",
      conceptNote: "No open flame means no hood and no suppression system: the lowest entry price and the simplest permit.",
      crew: "1–2 staff",
      turnkeyDescription: "120V espresso machine and grinder, commercial blender, ice machine, undercounter refrigerator, glass-door merchandiser, water filtration and softener.",
      includedEquipment: ["120V espresso machine and grinder", "Commercial blender", "Ice machine", "Undercounter refrigerator", "Glass-door merchandiser", "Water filtration and softener"],
      modelAddOns: [{ name: "Boba module", price: 1690 }, { name: "Second window", price: 690 }],
    },
    "si-14": {
      section: "All-electric · no hood needed",
      conceptNote: "No open flame means no hood and no suppression system: the lowest entry price and the simplest permit.",
      crew: "2–3 staff",
      turnkeyDescription: "120V soft-serve machine, 8-flavor dipping cabinet, chest freezer, shaved ice machine, refrigerated topping table, undercounter refrigerator.",
      includedEquipment: ["120V soft-serve machine", "8-flavor dipping cabinet", "Chest freezer", "Shaved ice machine", "Refrigerated topping table", "Undercounter refrigerator"],
      modelAddOns: [{ name: "Churro module with hood", price: 7900 }],
    },
    "ap-14": {
      section: "Specialty kitchens",
      bodyDescription: "14 ft · 7 ft hood",
      bestFor: "Burgers, fries, sandwiches",
      turnkeyDescription: "48 in gas griddle, 2 gas fryers (40 lb each), 48 in refrigerated salad prep table, heat-pump mini-split (A/C and heat), solar 4G Wi-Fi, smart cage padlocks (set of 3), menu TV mount.",
      includedEquipment: ["48 in gas griddle", "2 gas fryers · 40 lb each", "48 in refrigerated salad prep table", "Heat-pump mini-split · A/C and heat", "Solar 4G Wi-Fi", "Smart cage padlocks · set of 3", "Menu TV mount"],
      modelAddOns: [{ name: "Al pastor vertical broiler", price: 1490 }, { name: "Extra fryer", price: 1190 }],
    },
    "ap-16": {
      section: "Most popular",
      bestFor: "Burgers, wings, fries, breakfast. The layout most first-time owners choose.",
      body: "16.4 × 7.15 × 6.9 ft",
      overallLength: "About 21 ft with tongue",
      axles: "2 × 6,000 lb, 12 in electric brakes",
      gvwr: "12,000 lb",
      hood: "8 ft, UL-listed fan, UL 300 suppression",
      power: "50A 120/240V, all equipment 120V",
      gas: "Manifold with 4 spare ports, cage for 2 × 100 lb",
      airConditioning: "Mini-split, 12,000 BTU",
      crew: "2–3 people",
      includedEquipment: ["36 in gas griddle", "2 gas fryers, 40 lb each", "24 in 4-burner gas range", "48 in refrigerated prep table", "4-door upright refrigerator / freezer", "Spare gas ports and counter cut-out ready for one more appliance later"],
      popularAddOns: [{ name: "Roof LED sign", price: 1490 }, { name: "Generator", from: 1290 }, { name: "Digital menu screen", price: 1990 }],
    },
    "bbq-18": {
      section: "Specialty kitchens · BBQ Smokehouse",
      bodyDescription: "10 ft kitchen + 8 ft porch",
      bestFor: "Daily BBQ from a fixed pitch. Smoker and grill ride on a rear stainless porch outside the kitchen.",
      includedEquipment: ["Gravity-fed smoker", "36 in charcoal grill", "4-burner range", "Fryer", "Holding cabinet", "Steam table", "Prep table", "Reach-in"],
      safetyNote: "Charcoal smokers sit outside the hood and its UL 300 system; your local fire authority confirms clearances. Hood, suppression and electrical are re-checked for every layout change.",
    },
    "bbq-22": {
      section: "Specialty kitchens · BBQ Smokehouse XL",
      bodyDescription: "14 ft kitchen + 8 ft porch",
      bestFor: "Catering, festivals and big events.",
      servingWindows: "Two serving windows",
      axles: "2 × 7,000 lb axles",
      includedEquipment: ["2 smokers", "Charcoal grill", "Range", "2 fryers", "Holding cabinet", "Steam table", "Prep table", "4-door refrigerator / freezer"],
      modelAddOns: [{ name: "Folding porch canopy", from: 1490 }],
      safetyNote: "Charcoal smokers sit outside the hood and its UL 300 system; your local fire authority confirms clearances. Hood, suppression and electrical are re-checked for every layout change.",
    },
  },
  upgradePricingNotes: {
    general: "Prices include installation unless noted, on top of any base model. We re-check power, gas and weight for every option you add.",
    generator: "Generator prices are for the unit. Installation and hookup are quoted with your trailer.",
    menuTv: "43 in interior menu TV with mount. Mount standard on AP-14 Turnkey.",
    standardEquipment: ["Solar 4G Wi-Fi system is standard on AP-14 Turnkey.", "Smart padlocks for cages, set of 3 are standard on AP-14 Turnkey."],
    installation: "If a unit is in stock, options are installed in Atlanta. Options on a custom build are installed at the factory and may change the build time.",
  },
  purchaseJourney: [
    { step: 1, title: "Tell us your menu", detail: "Fill in our 3-minute form or message us. We suggest the right model." },
    { step: 2, title: "Drawings and quote", detail: "A floor plan and a written price within 48 hours. Revise until it is right." },
    { step: 3, title: "Reserve or build", detail: "A 50% deposit starts your build, with photo updates, or holds a unit if one is in stock." },
    { step: 4, title: "Handover", detail: "Pick up in Atlanta or get it delivered. We walk you through every system." },
  ],
  timing: {
    inStock: "Ready in days after payment.",
    customBuild: "About 4–5 months from approved drawings.",
  },
  payment: {
    inStock: "50% deposit reserves it, balance before pickup or delivery.",
    customBuild: "50% to start, including a $2,000 non-refundable design fee. 50% before delivery.",
    methods: ["Card", "Bank transfer"],
    financing: "Financing options available, subject to approval. Ask us for current terms.",
  },
  customBuild: {
    range: "10 to 24 ft",
    basis: "Quoted from the closest base model.",
    drawings: "Layout drawings and revisions included.",
  },
  serviceAndDelivery: {
    pickup: "Free pickup at our Atlanta lot.",
    delivery: { ratePerRoundTripMile: 3.5, minimum: 150, description: "Delivery, per round-trip mile from Atlanta ($150 minimum)." },
  },
  exclusions: ["Sales tax", "Title", "Registration", "Generator", "Propane", "Delivery"],
  disclaimers: [
    "All six base models are concept designs, built to order: every detail is confirmed with drawings before ordering.",
    "If a unit is in stock, its VIN and equipment are confirmed in writing.",
    "Prices are USD at the Atlanta, GA lot and valid through December 31, 2026.",
    "Final approval rests with your local health and fire authority.",
    "Photos from recent builds or concept renderings are illustrative; your layout may vary.",
    "Hood, suppression and electrical are re-checked for every layout change.",
  ],
  contactAndLocation: {
    phone: "+1 770-746-4733",
    email: "info@calvinstools.com",
    address: "2066 Joseph E. Boone Blvd NW, Atlanta, GA 30314",
    inventoryLocation: "Trailers in Mableton, GA; viewings and pickup by appointment.",
    language: "Hablamos español",
  },
  rentalCrossSell: "Not ready to buy? Rent by the day, week or month. Test your menu and location, then build the trailer you actually need.",
};
