// data/mockData.js
//
// Central mock data source for the Caliber storefront. In a real
// application this file would be replaced by calls to a product API or
// headless commerce backend (see README -> "From mock data to a real
// backend"), but every component in this project is written against this
// exact shape, so swapping the data layer later means replacing these
// exports, not rewriting the UI.

// ---------------------------------------------------------------------------
// Placeholder imagery
// ---------------------------------------------------------------------------
// Product photography here is generated on the fly via placehold.co rather
// than hot-linked from arbitrary third-party pages, for two reasons:
//
//   1. Reliability - placehold.co is a dedicated, stable placeholder-image
//      service (see next.config.js), so these URLs won't rot the way a
//      random hot-linked image from an unrelated site eventually would.
//
//   2. Rights - this project intentionally avoids sourcing real box art,
//      screenshots, or promotional stills for named commercial products
//      (e.g. Batman: Arkham Knight, Call of Duty: Modern Warfare III).
//      That artwork belongs to its publisher/studio and isn't something
//      this project can source or redistribute, so every product below
//      gets the same neutral, on-brand text placeholder instead - the
//      product names themselves are accurate, real titles (no different
//      from how any retailer lists them), only the imagery is a stand-in.
//
// Swap `image` for real, licensed product photography before shipping this
// to production - see the README's "Notes on mock assets" section.

const CATEGORY_THEME = {
  "pc-games": { bg: "17091F", fg: "B76CFF" },
  "pc-hardware": { bg: "071A1F", fg: "37D6C4" },
  sports: { bg: "07160F", fg: "5FD48A" },
  "home-appliances": { bg: "1F1607", fg: "FFB454" },
};

function placeholderImage(text, categorySlug, size = "800x800") {
  const theme = CATEGORY_THEME[categorySlug] || { bg: "13161D", fg: "EDEFF2" };
  const query = new URLSearchParams({ text, font: "montserrat" });
  return `https://placehold.co/${size}/${theme.bg}/${theme.fg}?${query.toString()}`;
}

// ---------------------------------------------------------------------------
// Categories
// ---------------------------------------------------------------------------

export const categories = [
  {
    id: "pc-games",
    slug: "pc-games",
    code: "PCG",
    name: "PC Games",
    tagline: "Digital & boxed titles",
    description:
      "Story-driven epics, competitive shooters, and everything in between, curated for PC.",
    icon: "Gamepad2",
    accent: "games",
  },
  {
    id: "pc-hardware",
    slug: "pc-hardware",
    code: "PCH",
    name: "PC Hardware & Components",
    tagline: "Build, upgrade, overclock",
    description:
      "GPUs, CPUs, memory, and everything else your next build or upgrade needs.",
    icon: "Cpu",
    accent: "hardware",
  },
  {
    id: "sports",
    slug: "sports",
    code: "SPT",
    name: "Sports Equipment",
    tagline: "Train, play, recover",
    description:
      "Gear for the gym, the trail, and the weekend league, built to actually hold up.",
    icon: "Dumbbell",
    accent: "sports",
  },
  {
    id: "home-appliances",
    slug: "home-appliances",
    code: "HMA",
    name: "Home Appliances",
    tagline: "Kitchen to climate control",
    description:
      "Smart, efficient appliances for the kitchen, laundry room, and everywhere between.",
    icon: "Home",
    accent: "appliances",
  },
];

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export const products = [
  // ---- PC Games -------------------------------------------------------
  {
    id: "pcg-001",
    name: "Batman: Arkham Knight",
    category: "pc-games",
    subcategory: "Action-Adventure",
    price: 29.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviewCount: 18420,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Batman: Arkham Knight", "pc-games"),
    description:
      "Step into the cape and cowl for the finale of the Arkham trilogy - patrol a fully realized Gotham City and face down the Joker's lingering influence over the city's underworld.",
    specs: {
      Platform: "PC (Steam / Epic Games)",
      Genre: "Action-Adventure",
      Developer: "Rocksteady Studios",
      "File Size": "~45 GB",
      Players: "Single-player",
    },
  },
  {
    id: "pcg-002",
    name: "Call of Duty: Modern Warfare III",
    category: "pc-games",
    subcategory: "FPS",
    price: 69.99,
    originalPrice: null,
    rating: 4.3,
    reviewCount: 24310,
    badge: "new",
    inStock: true,
    image: placeholderImage("Call of Duty: MW III", "pc-games"),
    description:
      "Task Force 141 - including Soap, Ghost, and Captain Price - reunite to hunt down a reconstituted global threat across campaign, co-op, and the series' signature multiplayer.",
    specs: {
      Platform: "PC (Battle.net / Steam)",
      Genre: "First-Person Shooter",
      Developer: "Sledgehammer Games",
      "File Size": "~150 GB",
      Players: "Campaign / Multiplayer / Zombies",
    },
  },
  {
    id: "pcg-003",
    name: "Cyberpunk 2077: Ultimate Edition",
    category: "pc-games",
    subcategory: "Open World",
    price: 49.99,
    originalPrice: 59.99,
    rating: 4.6,
    reviewCount: 31200,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Cyberpunk 2077", "pc-games"),
    description:
      "Every expansion and every patch in one definitive package - the complete, overhauled version of CD Projekt Red's neon-lit open-world RPG.",
    specs: {
      Platform: "PC (GOG / Steam / Epic Games)",
      Genre: "Action RPG",
      Developer: "CD Projekt Red",
      "File Size": "~115 GB",
      Players: "Single-player",
    },
  },
  {
    id: "pcg-004",
    name: "Elden Ring",
    category: "pc-games",
    subcategory: "RPG",
    price: 59.99,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 42750,
    badge: "hot",
    inStock: true,
    image: placeholderImage("Elden Ring", "pc-games"),
    description:
      "FromSoftware's sprawling dark-fantasy open world - brutal, beautiful, and relentlessly rewarding for players willing to learn its rules.",
    specs: {
      Platform: "PC (Steam)",
      Genre: "Action RPG",
      Developer: "FromSoftware",
      "File Size": "~60 GB",
      Players: "Single-player / Co-op",
    },
  },
  {
    id: "pcg-005",
    name: "Forza Horizon 5",
    category: "pc-games",
    subcategory: "Racing",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.7,
    reviewCount: 15680,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Forza Horizon 5", "pc-games"),
    description:
      "Race across a vibrant, ever-changing open-world Mexico with hundreds of the world's greatest cars, solo or with friends.",
    specs: {
      Platform: "PC (Steam / Microsoft Store)",
      Genre: "Racing",
      Developer: "Playground Games",
      "File Size": "~110 GB",
      Players: "Single-player / Multiplayer",
    },
  },
  {
    id: "pcg-006",
    name: "Red Dead Redemption 2",
    category: "pc-games",
    subcategory: "Open World",
    price: 29.99,
    originalPrice: 59.99,
    rating: 4.9,
    reviewCount: 38900,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Red Dead Redemption 2", "pc-games"),
    description:
      "Arthur Morgan's story of loyalty and survival in the dying days of the American frontier - one of the most detailed open worlds ever built.",
    specs: {
      Platform: "PC (Rockstar Games Launcher / Steam)",
      Genre: "Action-Adventure",
      Developer: "Rockstar Games",
      "File Size": "~150 GB",
      Players: "Single-player / Online",
    },
  },
  {
    id: "pcg-007",
    name: "Age of Empires IV",
    category: "pc-games",
    subcategory: "Strategy",
    price: 34.99,
    originalPrice: null,
    rating: 4.4,
    reviewCount: 8920,
    badge: null,
    inStock: true,
    image: placeholderImage("Age of Empires IV", "pc-games"),
    description:
      "Command civilizations across history in a real-time strategy epic that modernizes the genre without losing what made it great.",
    specs: {
      Platform: "PC (Steam / Microsoft Store)",
      Genre: "Real-Time Strategy",
      Developer: "Relic Entertainment",
      "File Size": "~50 GB",
      Players: "Single-player / Multiplayer",
    },
  },
  {
    id: "pcg-008",
    name: "God of War Ragnarok",
    category: "pc-games",
    subcategory: "Action-Adventure",
    price: 49.99,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 21430,
    badge: "new",
    inStock: true,
    image: placeholderImage("God of War Ragnarok", "pc-games"),
    description:
      "Kratos and Atreus journey through the Nine Realms as Fimbulwinter closes in - a genre-defining action epic, now on PC.",
    specs: {
      Platform: "PC (Steam)",
      Genre: "Action-Adventure",
      Developer: "Santa Monica Studio",
      "File Size": "~90 GB",
      Players: "Single-player",
    },
  },

  // ---- PC Hardware & Components -----------------------------------------
  {
    id: "pch-001",
    name: "NVIDIA GeForce RTX 4090 Founders Edition",
    category: "pc-hardware",
    subcategory: "Graphics Cards",
    price: 1599.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 3120,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("RTX 4090", "pc-hardware"),
    description:
      "The fastest consumer GPU on the market - 24GB of GDDR6X and Ada Lovelace architecture built for 4K gaming and heavy creative workloads.",
    specs: {
      Chipset: "AD102",
      Memory: "24GB GDDR6X",
      "Boost Clock": "2.52 GHz",
      TDP: "450W",
      Outputs: "3x DisplayPort, 1x HDMI",
    },
  },
  {
    id: "pch-002",
    name: "AMD Radeon RX 7900 XTX",
    category: "pc-hardware",
    subcategory: "Graphics Cards",
    price: 899.99,
    originalPrice: 999.99,
    rating: 4.6,
    reviewCount: 2440,
    badge: "sale",
    inStock: true,
    image: placeholderImage("RX 7900 XTX", "pc-hardware"),
    description:
      "RDNA 3 architecture delivers flagship 4K performance and 24GB of VRAM at a meaningfully lower price than the competition.",
    specs: {
      Chipset: "Navi 31",
      Memory: "24GB GDDR6",
      "Boost Clock": "2.5 GHz",
      TDP: "355W",
      Outputs: "2x DisplayPort, 2x HDMI",
    },
  },
  {
    id: "pch-003",
    name: "Intel Core i9-14900K",
    category: "pc-hardware",
    subcategory: "Processors",
    price: 589.99,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 5210,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Core i9-14900K", "pc-hardware"),
    description:
      "24 cores and clocks past 6 GHz out of the box - the fastest gaming CPU in Intel's current lineup.",
    specs: {
      Cores: "24 (8P + 16E)",
      Threads: "32",
      "Base Clock": "3.2 GHz",
      "Boost Clock": "Up to 6.0 GHz",
      Socket: "LGA 1700",
    },
  },
  {
    id: "pch-004",
    name: "AMD Ryzen 9 7950X3D",
    category: "pc-hardware",
    subcategory: "Processors",
    price: 649.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 3980,
    badge: "hot",
    inStock: true,
    image: placeholderImage("Ryzen 9 7950X3D", "pc-hardware"),
    description:
      "3D V-Cache pushes this 16-core chip to the top of the gaming benchmarks while staying genuinely capable for production work.",
    specs: {
      Cores: "16",
      Threads: "32",
      "Base Clock": "4.2 GHz",
      "Boost Clock": "Up to 5.7 GHz",
      Socket: "AM5",
    },
  },
  {
    id: "pch-005",
    name: "Corsair Vengeance 32GB DDR5-6000",
    category: "pc-hardware",
    subcategory: "Memory",
    price: 109.99,
    originalPrice: 139.99,
    rating: 4.7,
    reviewCount: 9640,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Vengeance DDR5 32GB", "pc-hardware"),
    description:
      "A matched 2x16GB kit tuned for the latest AMD and Intel platforms, with tight CL30 timings out of the box.",
    specs: {
      Capacity: "32GB (2x16GB)",
      Speed: "DDR5-6000",
      Latency: "CL30",
      Voltage: "1.35V",
    },
  },
  {
    id: "pch-006",
    name: "Samsung 990 Pro 2TB NVMe SSD",
    category: "pc-hardware",
    subcategory: "Storage",
    price: 149.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 7320,
    badge: null,
    inStock: true,
    image: placeholderImage("Samsung 990 Pro 2TB", "pc-hardware"),
    description:
      "PCIe 4.0 speeds up to 7,450 MB/s with a nickel-coated controller that keeps temperatures in check under sustained load.",
    specs: {
      Capacity: "2TB",
      Interface: "PCIe 4.0 x4 NVMe",
      "Sequential Read": "7,450 MB/s",
      "Sequential Write": "6,900 MB/s",
    },
  },
  {
    id: "pch-007",
    name: "ASUS ROG Strix Z790-E Gaming WiFi",
    category: "pc-hardware",
    subcategory: "Motherboards",
    price: 469.99,
    originalPrice: null,
    rating: 4.5,
    reviewCount: 1870,
    badge: null,
    inStock: true,
    image: placeholderImage("ROG Strix Z790-E", "pc-hardware"),
    description:
      "A fully-loaded LGA 1700 board with 20+1 power stages, PCIe 5.0, and WiFi 6E for a no-compromise Intel build.",
    specs: {
      Socket: "LGA 1700",
      Chipset: "Z790",
      Memory: "DDR5, up to 128GB",
      PCIe: "PCIe 5.0 x16",
    },
  },
  {
    id: "pch-008",
    name: "Corsair RM850x 850W 80+ Gold PSU",
    category: "pc-hardware",
    subcategory: "Power Supplies",
    price: 139.99,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 6540,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Corsair RM850x", "pc-hardware"),
    description:
      "Fully modular and whisper-quiet, with 80+ Gold certification - enough clean headroom for a high-end GPU with room to grow.",
    specs: {
      Wattage: "850W",
      Efficiency: "80+ Gold",
      Modularity: "Fully Modular",
      Fan: "135mm Zero RPM",
    },
  },
  {
    id: "pch-009",
    name: "NZXT Kraken Elite 360 AIO Cooler",
    category: "pc-hardware",
    subcategory: "Cooling",
    price: 279.99,
    originalPrice: null,
    rating: 4.6,
    reviewCount: 2120,
    badge: "new",
    inStock: true,
    image: placeholderImage("NZXT Kraken Elite 360", "pc-hardware"),
    description:
      "A 360mm liquid cooler with a customizable LCD pump head, built to keep flagship CPUs cool and quiet under full load.",
    specs: {
      "Radiator Size": "360mm",
      Fans: "3x 120mm",
      Display: "2.36-inch LCD",
      Socket: "Intel & AMD",
    },
  },

  // ---- Sports Equipment ---------------------------------------------------
  {
    id: "spt-001",
    name: "Adjustable Dumbbell Set (5-50 lbs)",
    category: "sports",
    subcategory: "Fitness & Strength",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.7,
    reviewCount: 5430,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Adjustable Dumbbells", "sports"),
    description:
      "A single pair that replaces fifteen sets of fixed dumbbells - quick-turn dial adjustment from 5 to 50 lbs per hand.",
    specs: {
      "Weight Range": "5-50 lbs (per dumbbell)",
      Adjustment: "Dial system",
      Material: "Steel plates, rubber shell",
    },
  },
  {
    id: "spt-002",
    name: "Premium Yoga Mat Pro (6mm)",
    category: "sports",
    subcategory: "Yoga & Wellness",
    price: 49.99,
    originalPrice: null,
    rating: 4.6,
    reviewCount: 8120,
    badge: null,
    inStock: true,
    image: placeholderImage("Yoga Mat Pro", "sports"),
    description:
      "Extra cushioning and a non-slip natural rubber base for a mat that holds up through daily practice.",
    specs: {
      Thickness: "6mm",
      Material: "Natural rubber + microfiber",
      Dimensions: "183cm x 68cm",
    },
  },
  {
    id: "spt-003",
    name: "Trek Marlin 7 Mountain Bike",
    category: "sports",
    subcategory: "Cycling",
    price: 749.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 1240,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Trek Marlin 7", "sports"),
    description:
      "A trail-ready hardtail with a lightweight aluminum frame and hydraulic disc brakes for confident control on rough terrain.",
    specs: {
      Frame: "Alpha Silver Aluminum",
      Drivetrain: "2x9 Speed",
      Brakes: "Hydraulic Disc",
      "Wheel Size": "29-inch",
    },
  },
  {
    id: "spt-004",
    name: "Wilson Evolution Official Basketball",
    category: "sports",
    subcategory: "Team Sports",
    price: 34.99,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 4210,
    badge: "hot",
    inStock: true,
    image: placeholderImage("Wilson Evolution", "sports"),
    description:
      "The official ball of high-school and college basketball - a composite leather cover that only gets better with break-in.",
    specs: {
      Size: "Official (Size 7)",
      Material: "Composite Leather",
      Use: "Indoor",
    },
  },
  {
    id: "spt-005",
    name: "4-Person Dome Camping Tent",
    category: "sports",
    subcategory: "Outdoor & Camping",
    price: 189.99,
    originalPrice: null,
    rating: 4.5,
    reviewCount: 2870,
    badge: null,
    inStock: true,
    image: placeholderImage("Dome Camping Tent", "sports"),
    description:
      "Weatherproof and quick to pitch, with a full-coverage rainfly and enough room for four sleepers plus gear.",
    specs: {
      Capacity: "4 person",
      "Setup Time": "~8 minutes",
      "Waterproof Rating": "3000mm",
    },
  },
  {
    id: "spt-006",
    name: "Resistance Bands Set (5-Band)",
    category: "sports",
    subcategory: "Fitness & Strength",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.5,
    reviewCount: 9640,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Resistance Bands", "sports"),
    description:
      "Five resistance levels in one compact set, built for strength work, mobility, and warm-ups anywhere.",
    specs: {
      Bands: "5 (10-50 lbs resistance)",
      Material: "Natural latex",
      Includes: "Door anchor, carry bag",
    },
  },
  {
    id: "spt-007",
    name: "Adjustable Weight Bench",
    category: "sports",
    subcategory: "Fitness & Strength",
    price: 159.99,
    originalPrice: null,
    rating: 4.6,
    reviewCount: 3320,
    badge: null,
    inStock: true,
    image: placeholderImage("Adjustable Weight Bench", "sports"),
    description:
      "Seven back positions and three seat positions cover flat, incline, and decline work in one folding frame.",
    specs: {
      "Weight Capacity": "600 lbs",
      Positions: "7 backrest / 3 seat",
      Foldable: "Yes",
    },
  },
  {
    id: "spt-008",
    name: "Spalding Pro Soccer Ball",
    category: "sports",
    subcategory: "Team Sports",
    price: 29.99,
    originalPrice: null,
    rating: 4.4,
    reviewCount: 1980,
    badge: "new",
    inStock: true,
    image: placeholderImage("Spalding Pro Soccer Ball", "sports"),
    description:
      "Match-grade construction with a butyl bladder for consistent air retention, ready for practice or game day.",
    specs: {
      Size: "Size 5",
      Material: "TPU Cover",
      Use: "Outdoor/Indoor",
    },
  },

  // ---- Home Appliances -----------------------------------------------------
  {
    id: "hma-001",
    name: "Samsung 28 cu.ft Smart French Door Refrigerator",
    category: "home-appliances",
    subcategory: "Kitchen",
    price: 1899.99,
    originalPrice: 2199.99,
    rating: 4.6,
    reviewCount: 3210,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Smart Refrigerator", "home-appliances"),
    description:
      "Family-sized capacity with a built-in touchscreen hub, dual ice makers, and Wi-Fi-connected temperature management.",
    specs: {
      Capacity: "28 cu. ft.",
      Type: "French Door",
      "Smart Features": "Wi-Fi, Touchscreen Hub",
      "Ice Maker": "Dual (Cubed + Ice Bites)",
    },
  },
  {
    id: "hma-002",
    name: "Dyson V15 Detect Cordless Vacuum",
    category: "home-appliances",
    subcategory: "Cleaning",
    price: 649.99,
    originalPrice: null,
    rating: 4.7,
    reviewCount: 6420,
    badge: "best-seller",
    inStock: true,
    image: placeholderImage("Dyson V15 Detect", "home-appliances"),
    description:
      "A laser dust detector reveals what regular vacuums miss, backed by up to 60 minutes of cordless runtime.",
    specs: {
      Runtime: "Up to 60 min",
      "Bin Capacity": "0.77L",
      Filtration: "HEPA",
      Weight: "3.1 kg",
    },
  },
  {
    id: "hma-003",
    name: "Breville Barista Express Espresso Machine",
    category: "home-appliances",
    subcategory: "Kitchen",
    price: 699.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 4870,
    badge: null,
    inStock: true,
    image: placeholderImage("Barista Express", "home-appliances"),
    description:
      "A built-in conical burr grinder, precise temperature control, and a manual steam wand for genuine cafe-quality espresso at home.",
    specs: {
      Type: "Semi-automatic",
      Grinder: "Built-in conical burr",
      Boiler: "Thermocoil",
      "Water Tank": "2L",
    },
  },
  {
    id: "hma-004",
    name: "LG 5.2 cu.ft Front Load Washer",
    category: "home-appliances",
    subcategory: "Laundry",
    price: 899.99,
    originalPrice: null,
    rating: 4.5,
    reviewCount: 2340,
    badge: null,
    inStock: true,
    image: placeholderImage("LG Front Load Washer", "home-appliances"),
    description:
      "AI-based load sensing and a steam cycle that lifts stains without harsh detergent, all from a quiet direct-drive motor.",
    specs: {
      Capacity: "5.2 cu. ft.",
      Type: "Front Load",
      "Steam Cycle": "Yes",
      "Energy Star": "Certified",
    },
  },
  {
    id: "hma-005",
    name: "Dyson Pure Cool Air Purifier & Fan",
    category: "home-appliances",
    subcategory: "Climate Control",
    price: 449.99,
    originalPrice: 549.99,
    rating: 4.6,
    reviewCount: 3980,
    badge: "sale",
    inStock: true,
    image: placeholderImage("Dyson Pure Cool", "home-appliances"),
    description:
      "A sealed HEPA and activated-carbon filter system paired with bladeless airflow that purifies and cools in one pass.",
    specs: {
      Filtration: "HEPA H13 + Activated Carbon",
      Coverage: "Up to 800 sq ft",
      Modes: "Auto, Sleep, Fan",
    },
  },
  {
    id: "hma-006",
    name: "Instant Pot Duo Plus 7-in-1 (6 Qt)",
    category: "home-appliances",
    subcategory: "Small Appliances",
    price: 89.99,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 18200,
    badge: "hot",
    inStock: true,
    image: placeholderImage("Instant Pot Duo Plus", "home-appliances"),
    description:
      "Pressure cooker, slow cooker, rice cooker, steamer, saute pan, yogurt maker, and warmer, all in one countertop footprint.",
    specs: {
      Capacity: "6 Quart",
      Functions: "7-in-1",
      Presets: "13 Smart Programs",
    },
  },
  {
    id: "hma-007",
    name: "Google Nest Learning Thermostat",
    category: "home-appliances",
    subcategory: "Climate Control",
    price: 249.99,
    originalPrice: null,
    rating: 4.5,
    reviewCount: 9640,
    badge: "new",
    inStock: true,
    image: placeholderImage("Nest Learning Thermostat", "home-appliances"),
    description:
      "Learns your schedule within a week and automatically turns itself down when nobody's home, to help save on energy bills.",
    specs: {
      Compatibility: "Most 24V HVAC systems",
      Connectivity: "Wi-Fi",
      Display: "2.1-inch color LCD",
    },
  },
  {
    id: "hma-008",
    name: "KitchenAid Artisan Stand Mixer",
    category: "home-appliances",
    subcategory: "Small Appliances",
    price: 379.99,
    originalPrice: 429.99,
    rating: 4.9,
    reviewCount: 15230,
    badge: "sale",
    inStock: true,
    image: placeholderImage("KitchenAid Artisan Mixer", "home-appliances"),
    description:
      "The tilt-head classic - 10 speeds and a 5-quart stainless bowl that handles everything from meringue to bread dough.",
    specs: {
      Capacity: "5 Quart",
      Speeds: "10",
      Motor: "325 Watts",
      "Attachments Hub": "Yes",
    },
  },
];

// ---------------------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------------------

export function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug, { limit } = {}) {
  const matches = products.filter((product) => product.category === slug);
  return typeof limit === "number" ? matches.slice(0, limit) : matches;
}

export function getSubcategories(slug) {
  const values = products
    .filter((product) => product.category === slug)
    .map((product) => product.subcategory);
  return Array.from(new Set(values));
}

export function getProductById(id) {
  return products.find((product) => product.id === id);
}

export function searchProducts(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return products.filter((product) =>
    [product.name, product.subcategory, product.description]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
  );
}

export function getCatalogStats() {
  const avgRating =
    products.reduce((sum, product) => sum + product.rating, 0) /
    products.length;
  return {
    categoryCount: categories.length,
    productCount: products.length,
    averageRating: Math.round(avgRating * 10) / 10,
  };
}
