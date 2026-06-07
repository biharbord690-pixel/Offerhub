import { Product } from "../types";

export const DEFAULT_PRODUCTS: Product[] = [
  // MOBILE PHONES
  {
    id: "iphone-15-pro-max",
    name: "Apple iPhone 15 Pro Max (Titanium, 256GB)",
    brand: "Apple",
    category: "Mobiles",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=60",
    price: 1199,
    amazonUrl: "https://www.amazon.in/s?k=iPhone+15+Pro+Max&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=iPhone+15+Pro+Max&utm_source=abhinavkr",
    description: "The ultimate iPhone featuring a strong and lightweight titanium design, ground-breaking new 5x Telephoto camera, and the industry-redefining A17 Pro chip.",
    rating: 4.8,
    reviewsCount: 1420,
    specifications: [
      { label: "Display Specs", value: '6.7" Super Retina XDR OLED, 120Hz LTPO ProMotion' },
      { label: "Processor Unit", value: "Apple A17 Pro (3nm Hexa-Core)" },
      { label: "System RAM", value: "8GB LPDDR5X" },
      { label: "Storage", value: "256GB / 512GB / 1TB" },
      { label: "Rear Cameras", value: "48MP Main + 12MP Ultra-wide + 12MP 5x Zoom" },
      { label: "Front Camera", value: "12MP TrueDepth (f/1.9)" },
      { label: "Battery & charging", value: "4444 mAh (25W Charging)" },
      { label: "Operating System", value: "iOS 17 (Upgrades to iOS 18)" }
    ],
    pros: [
      "Aerospace-grade Titanium is lightweight and highly resistant",
      "5x tetraprism optical zoom camera takes crystal-clear shots",
      "Double speed transfer using USB-C 3 interface"
    ],
    cons: [
      "Premium, luxury tier pricing with costly standard upgrades",
      "Noticeably slower charging compared to concurrent flagships"
    ]
  },
  {
    id: "samsung-galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra (Titanium Gray, 512GB)",
    brand: "Samsung",
    category: "Mobiles",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=60",
    price: 1299,
    amazonUrl: "https://www.amazon.in/s?k=Galaxy+S24+Ultra&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Galaxy+S24+Ultra&utm_source=abhinavkr",
    description: "Meet Galaxy S24 Ultra, the ultimate form of Galaxy Ultra with a new titanium exterior and a flat 6.8-inch screen. Dynamic Zoom capabilities fueled by Galaxy AI.",
    rating: 4.9,
    reviewsCount: 2310,
    specifications: [
      { label: "Display Specs", value: '6.8" Dynamic AMOLED 2X, LTPO 120Hz, Gorilla Armor' },
      { label: "Processor Unit", value: "Snapdragon 8 Gen 3 For Galaxy (4nm)" },
      { label: "System RAM", value: "12GB LPDDR5X" },
      { label: "Storage", value: "256GB / 512GB / 1TB" },
      { label: "Rear Cameras", value: "200MP + 50MP + 12MP + 10MP Quad Camera System" },
      { label: "Front Camera", value: "12MP Dual Pixel Dual-Video" },
      { label: "Battery Unit", value: "5000 mAh (45W Fast Charging)" },
      { label: "Operating System", value: "Android 14 (One UI 6.1 with AI)" }
    ],
    pros: [
      "Gorilla Armor reduces screen reflections by up to 75%",
      "Incredible Galaxy AI photo editing, translation and search tools",
      "Includes precise, pressure-sensitive S-Pen Stylus"
    ],
    cons: [
      "Extremely sharp rectangular frame can feel uncomfortable to hold",
      "Noticeable price rise over previous generations"
    ]
  },
  {
    id: "oneplus-12",
    name: "OnePlus 12 (Silky Black, 256GB)",
    brand: "OnePlus",
    category: "Mobiles",
    imageUrl: "https://images.unsplash.com/photo-1565630916779-e303be97b6f5?w=600&auto=format&fit=crop&q=60",
    price: 799,
    amazonUrl: "https://www.amazon.in/s?k=OnePlus+12&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=OnePlus+12&utm_source=abhinavkr",
    description: "Redefined flagship smartphone pairing the massive Qualcomm Snapdragon 8 Gen 3 processor, 100W SuperVOOC rapid charger, and 4th Gen Hasselblad Camera system.",
    rating: 4.7,
    reviewsCount: 980,
    specifications: [
      { label: "Display Specs", value: '6.82" 2K Oriental LTPO AMOLED, 120Hz, 4500 nits' },
      { label: "Processor Unit", value: "Snapdragon 8 Gen 3 Mobile platform" },
      { label: "System RAM", value: "12GB / 16GB LPDDR5X" },
      { label: "Storage", value: "256GB / 512GB UFS 4.0 status" },
      { label: "Rear Cameras", value: "50MP LYT-808 + 64MP Hasselblad Periscope + 48MP Ultrawide" },
      { label: "Front Camera", value: "32MP Dual-OIS selfie" },
      { label: "Battery Unit", value: "5400 mAh (100W Wired / 50W Wireless)" },
      { label: "Operating System", value: "OxygenOS based on stable Android 14" }
    ],
    pros: [
      "100W charge speeds goes from 0 to 100% in exactly 26 minutes",
      "Gigantic 5400 mAh power cell ensures up to 10 hours screen runtime",
      "Premium Hasselblad integration gives beautiful natural color presets"
    ],
    cons: [
      "Lacks full IP68 certification in all regional markets",
      "Curved screens are prone to accidental hand-palm triggers"
    ]
  },

  // ELECTRONICS
  {
    id: "sony-wh1000xm5",
    name: "Sony WH-1000XM5 Wireless Over-Ear Active Noise Cancelling Headphones",
    brand: "Sony",
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
    price: 399,
    amazonUrl: "https://www.amazon.in/s?k=Sony+WH-1000XM5&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Sony+WH-1000XM5&utm_source=abhinavkr",
    description: "Sony's class-leading active noise-canceling over-ear headphones. Features 8 microphones, Auto NC Optimizer, and incredible call clarity with new 30mm drivers.",
    rating: 4.8,
    reviewsCount: 4520,
    specifications: [
      { label: "Design Type", value: "Over-Ear Wireless Headband structure" },
      { label: "Driver Size", value: "30mm customized premium acoustic drivers" },
      { label: "Noise Cancelling", value: "Industry-leading dual processor active NC" },
      { label: "Battery Runtime", value: "Up to 30 hours of continuous wireless playback" },
      { label: "Rapid Charge", value: "3 minutes charge provides 3 hours playback" },
      { label: "Microphones", value: "8 mics total with precision voice pickup tech" },
      { label: "Connectivity", value: "Bluetooth 5.2, multipoint dual device pairing" },
      { label: "Audio Profile", value: "Hi-Res Wireless, LDAC, DSEE Extreme AI" }
    ],
    pros: [
      "Breathtaking noise isolation filters out high frequency city noise",
      "Featherlight, stylish design with comfortable pressure-relieving ear-pads",
      "Incredible mic array blocks heavy wind noise during calling"
    ],
    cons: [
      "Does not fold into a compact carrying shape anymore",
      "Not officially rated for sweat or water resistance"
    ]
  },
  {
    id: "macbook-air-m3",
    name: "Apple 2024 MacBook Air Laptop (M3 chip, 13.6-inch, 16GB, 512GB)",
    brand: "Apple",
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=60",
    price: 1099,
    amazonUrl: "https://www.amazon.in/s?k=MacBook+Air+M3&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=MacBook+Air+M3&utm_source=abhinavkr",
    description: "The lightweight champion laptop is now twice as powerful with Apple M3 silicon. Features a brilliant Liquid Retina display, durable recycled aluminum body, and up to 18 hours battery.",
    rating: 4.9,
    reviewsCount: 1050,
    specifications: [
      { label: "Display Specs", value: '13.6-inch Liquid Retina display with 500 nits' },
      { label: "Processor Unit", value: "Apple M3 (8-core CPU / 10-core GPU)" },
      { label: "System RAM", value: "16GB Unified memory architecture" },
      { label: "Storage Size", value: "512GB Solid State Drive (SSD)" },
      { label: "Battery life", value: "Up to 18 hours localized video playback" },
      { label: "Weight", value: "2.7 lbs (Super thin 11.3mm design)" },
      { label: "Webcam", value: "1080p FaceTime HD premium module" },
      { label: "Keyboard", value: "Backlit Magic Keyboard with Touch ID finger scanner" }
    ],
    pros: [
      "Unbelievable power-to-weight ratio with silent fanless operations",
      "Supports dual external displays with the laptop lid closed",
      "Exceptional tactile key feedback and oversized trackpad"
    ],
    cons: [
      "Highly restricted port array (only two Thunderbolt/USB-C slots)",
      "Cannot customize RAM or SSD after retail purchase"
    ]
  },
  {
    id: "ipad-pro-m4",
    name: "Apple 11-inch iPad Pro (M4 chip, Ultra Retina XDR, 256GB)",
    brand: "Apple",
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=60",
    price: 999,
    amazonUrl: "https://www.amazon.in/s?k=iPad+Pro+M4&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=iPad+Pro+M4&utm_source=abhinavkr",
    description: "Impossible thin design hosting the breakthrough Tandem OLED Ultra Retina XDR display, outrageous graphics acceleration with Apple M4 Processor, and fast wireless.",
    rating: 4.7,
    reviewsCount: 620,
    specifications: [
      { label: "Display Specs", value: '11" Tandem OLED Ultra Retina XDR, ProMotion 120Hz' },
      { label: "Processor Unit", value: "Apple M4 Chip (9-core CPU / 10-core GPU)" },
      { label: "System RAM", value: "8GB Dedicated Unified RAM" },
      { label: "Storage Size", value: "256GB Ultra-fast internal drive" },
      { label: "Build profile", value: "Thinnest Apple product ever at 5.3mm thick" },
      { label: "Connectivity", value: "Wi-Fi 6E, Bluetooth 5.3, Thunderbolt 4 Port" },
      { label: "Audio", value: "Four speakers array, studio-quality microphoning" },
      { label: "Accessories", value: "Compatible with Apple Pencil Pro & Magic Keyboard" }
    ],
    pros: [
      "Tandem OLED panel delivers stunning 1600 nits peak HDR highlights",
      "M4 processor handles professional 4K ProRes rendering effortlessly",
      "Practically weightless frame causes zero strain during hand holding"
    ],
    cons: [
      "iPadOS remains limited for heavy multi-tasking desktop work",
      "Apple Pencil Pro and keyboard accessories purchased separately"
    ]
  },

  // CLOTHING (APPAREL)
  {
    id: "levis-sherpa-jacket",
    name: "Levi's Men's Type III Sherpa Lined Trucker Denim Jacket",
    brand: "Levi's",
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=60",
    price: 98,
    amazonUrl: "https://www.amazon.in/s?k=Levis+Sherpa+Denim+Jacket&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Levis+Sherpa+Denim+Jacket&utm_source=abhinavkr",
    description: "An iconic casual layer designed with thick sherpa insulation in the body and quilted sleeve lining. Standard fit with traditional metal button closures.",
    rating: 4.6,
    reviewsCount: 1840,
    specifications: [
      { label: "Material Composition", value: "100% thick premium cotton canvas/denim outer cover" },
      { label: "Inner Insulation", value: "100% warm polyester soft sherpa lining" },
      { label: "Sleeve build", value: "Polyester quilted jacket insulation inside sleeves" },
      { label: "Closure style", value: "Authentic heavy-grade metal branded buttons list" },
      { label: "Pockets array", value: "2 chest snap buttons, 2 hand-warmer slide slots" },
      { label: "Fit silhouette", value: "Regular standard trucker length (hip length)" },
      { label: "Style Profile", value: "Classic American western aesthetic streetwear style" },
      { label: "Wash Guidance", value: "Machine wash cold inside-out, tumble dry low" }
    ],
    pros: [
      "Incredible structural warmth with thick sherpa pile",
      "Grows more soft and custom-fit over multiple washes",
      "Highly durable construction lasts for decades of seasonal cycles"
    ],
    cons: [
      "Slightly snug around shoulders; consider sizing up if layering with sweaters",
      "Heavyweight garment that is difficult to pack into small suitcases"
    ]
  },
  {
    id: "nike-windrunner-jacket",
    name: "Nike Sportswear Windrunner Men's Hooded Windbreaker Jacket",
    brand: "Nike",
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=60",
    price: 85,
    amazonUrl: "https://www.amazon.in/s?k=Nike+Windrunner+Jacket&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Nike+Windrunner+Jacket&utm_source=abhinavkr",
    description: "The classic athletic jacket returns with water-repellent micro-mesh woven sheets, lightweight performance chevron chest layout and mesh interior cooling lines.",
    rating: 4.7,
    reviewsCount: 1210,
    specifications: [
      { label: "Material", value: "100% recycled lightweight mesh-weave polyester fibers" },
      { label: "Waterproofing", value: "DWR (Durable Water Repellent) surface coating" },
      { label: "Interior lining", value: "Ultra-breathable dry-wicking interior mesh lines" },
      { label: "Cuff type", value: "Ribbed heavy-tensile elastic sleeves & waistband" },
      { label: "Hood structure", value: "Multi-panel adjustable hood featuring premium drawcords" },
      { label: "Pockets", value: "Two secure side pockets utilizing durable zippers" },
      { label: "Venting", value: "Classic chevron style backside breathing vent flaps" },
      { label: "Logo detail", value: "Reflective thermo-transfer Nike Swoosh logo" }
    ],
    pros: [
      "Practically weightless, blocks wind chill completely on active jogs",
      "Superb air ventilation prevents sweat build-up under high intensity",
      "Folds down easily into a convenient, pocket-sized packing shape"
    ],
    cons: [
      "Provides zero thermal insulation for heavy winter sub-zero days",
      "May produce standard crinkling, swooshing sounds during active motion"
    ]
  },
  {
    id: "adidas-trefoil-hoodie",
    name: "Adidas Originals Men's Trefoil Premium French Terry Hoodie",
    brand: "Adidas",
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=60",
    price: 65,
    amazonUrl: "https://www.amazon.in/s?k=Adidas+Trefoil+Hoodie&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Adidas+Trefoil+Hoodie&utm_source=abhinavkr",
    description: "A thick, relaxed classic hoodie crafted from heavyweight sustainably-sourced French Terry cotton. Features a bold screen-printed trefoil logo chest plate.",
    rating: 4.5,
    reviewsCount: 3410,
    specifications: [
      { label: "Material Composition", value: "100% Organic Cotton premium French Terry weaves" },
      { label: "Fabric weight", value: "430 GSM heavyweight premium material profile" },
      { label: "Pocket Type", value: "Front continuous Kangaroo slip-in hand pocket" },
      { label: "Hood style", value: "Cross-over neck layout with heavy flat drawstring cord" },
      { label: "Sleeve fit", value: "Drop-shoulder ribbed cuff design silhouette" },
      { label: "Fit Outline", value: "Modern streetwear oversized loose aesthetic" },
      { label: "Logo visual", value: "Distressed retro active adidas graphic center" },
      { label: "Skin comfort", value: "Plush unbrushed tactile loopback cotton interiors" }
    ],
    pros: [
      "Incredibly thick French Terry cotton holds its heavy shape perfectly",
      "Stitched with shrink-resistant yarns to maintain fit across washes",
      "Thick hood retains vertical shape instead of draping flat"
    ],
    cons: [
      "Unbrushed interior represents a cooler, structured wear than fleece",
      "Runs notably broad; users wanting a close fit should buy one size down"
    ]
  },

  // FOOTWEAR
  {
    id: "nike-pegasus-40",
    name: "Nike Air Zoom Pegasus 40 Road Running Shoes (Triple Black)",
    brand: "Nike",
    category: "Footwear",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60",
    price: 130,
    amazonUrl: "https://www.amazon.in/s?k=Nike+Pegasus+40&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Nike+Pegasus+40&utm_source=abhinavkr",
    description: "The trusted workhorse with wings returns. Designed for neutral runners, the Pegasus 40 combines reactive Nike React foam and dual Zoom Air units for a smooth ride.",
    rating: 4.8,
    reviewsCount: 1750,
    specifications: [
      { label: "Footwear Category", value: "Neutral road running / everyday training shoes" },
      { label: "Midsole core", value: "Nike React lightweight high-rebound cushioning foam" },
      { label: "Air technology", value: "Dual Zoom Air units (one placed in forefoot, one in heel)" },
      { label: "Upper material", value: "Engineered single-layer breathable knit sandwich mesh" },
      { label: "Outsole grip", value: "Waffle-inspired durable carbon rubber outsole" },
      { label: "Heel-to-toe drop", value: "10mm (Neutral stride alignment)" },
      { label: "Flywire tech", value: "Dynamic midfoot arch band lock down support" },
      { label: "Average weight", value: "9.6 oz (Men's standard size US 9)" }
    ],
    pros: [
      "Perfect balanced bounce that protects calf muscles over intensive miles",
      "Very sturdy, outsoles reliably survive over 500 miles on paved concrete",
      "Comfortably wide toe box reduces friction during hot summer workouts"
    ],
    cons: [
      "Slightly heavy compared to modern race-specific super shoe designs",
      "Lacks massive visual redesign compared to previous Pegasus iterations"
    ]
  },
  {
    id: "adidas-ultraboot-light",
    name: "Adidas Ultraboost Light Performance Training Footwear",
    brand: "Adidas",
    category: "Footwear",
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=60",
    price: 190,
    amazonUrl: "https://www.amazon.in/s?k=Adidas+Ultraboost+Light&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Adidas+Ultraboost+Light&utm_source=abhinavkr",
    description: "Experience epic energy with the light-ever Ultraboost. Formulated with our groundbreaking Boost foam compounds and Continental Rubber outsoles.",
    rating: 4.7,
    reviewsCount: 1420,
    specifications: [
      { label: "Midsole tech", value: "Ultraboost Light (30% lighter compound molecules)" },
      { label: "Upper build", value: "Primeknit+ foot-hugging ocean-plastic recycled knit" },
      { label: "Outsole rubber", value: "Continental Brand premium traction rubber tire compound" },
      { label: "Stability profile", value: "LEP (Linear Energy Push) rigid reinforcement fork" },
      { label: "Heel grip", value: "Ergonomic molded external Heel Counter guides" },
      { label: "Arch fit", value: "Supportive sock-like compression sleeve fit" },
      { label: "Sustainability", value: "Made partially with Parley Ocean Plastic yarns" },
      { label: "Drop height", value: "10mm cushioned heel offset" }
    ],
    pros: [
      "Extremely comfortable underfoot feel, literally feels like cruising on clouds",
      "Continental rubber outsole provides stellar grip on wet asphalt surfaces",
      "Primeknit material stretches effortlessly around wide or swollen feet"
    ],
    cons: [
      "Expensive initial retail pricing compared to typical sneakers",
      "Snug sock-like collar can feel tricky to slip into initially"
    ]
  },

  // HOME & KITCHEN
  {
    id: "instant-pot-duo-plus",
    name: "Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker, Sterilizer & Slow Cooker",
    brand: "Instant Pot",
    category: "Home & Kitchen",
    imageUrl: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=60",
    price: 129,
    amazonUrl: "https://www.amazon.in/s?k=Instant+Pot+Duo+Plus&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Instant+Pot+Duo+Plus&utm_source=abhinavkr",
    description: "Prepare delicious meals 70% faster with the Instant Pot Duo Plus. Integrates pressure cooking, slow cooking, rice cooking, yogurt making, sterilizing, and sous vide.",
    rating: 4.8,
    reviewsCount: 5620,
    specifications: [
      { label: "Device Capacity", value: "6 Quarts (Serves up to 6 people family size)" },
      { label: "Power Output", value: "1000 Watts high-speed thermal heating element" },
      { label: "Cooking Modes", value: "9-in-1 auto-presets (Pressure, Slow, Rice, Sauté, etc.)" },
      { label: "Internal Pot", value: "Food-grade SUS304 dual-layer stainless steel pot" },
      { label: "Pressure Lid", value: "Auto-sealing smart lock with dynamic whisper-quiet release" },
      { label: "Control Panel", value: "Large blue LCD digital screen featuring intuitive progress bars" },
      { label: "Safety Shield", value: "10+ built-in safety protection mechanisms" },
      { label: "Bundle items", value: "Includes steam rack, extra sealing ring, silicone mitts" }
    ],
    pros: [
      "Replaces nine separate kitchen tools, freeing up premium kitchen counter space",
      "Super-safe automated steam discharge keeps fingers far away from heat",
      "Dishwasher-safe inner pot makes dinner cleanup incredibly painless"
    ],
    cons: [
      "Bulky unit takes up significant kitchen cupboard drawer space",
      "The silicone rubber ring can absorb stubborn savory food odors"
    ]
  },
  {
    id: "philips-airfryer-xl",
    name: "Philips Premium Airfryer XL with Fat Removal Technology",
    brand: "Philips",
    category: "Home & Kitchen",
    imageUrl: "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=600&auto=format&fit=crop&q=60",
    price: 149,
    amazonUrl: "https://www.amazon.in/s?k=Philips+Airfryer+XL&tag=abhinavkr-21",
    flipkartUrl: "https://www.flipkart.com/search?q=Philips+Airfryer+XL&utm_source=abhinavkr",
    description: "The healthiest way to fry, bake, grill, and roast the family meals. Utilizing Rapid Air Flow technology to reduce fat and crisp up foods with up to 90% less oil.",
    rating: 4.7,
    reviewsCount: 3120,
    specifications: [
      { label: "Basket Capacity", value: "1.2 Kilograms / 6.2 Liters (Extra Large basket)" },
      { label: "Air Circulation", value: "Twin TurboStar Rapid horizontal convection air currents" },
      { label: "Reduction tech", value: "Patented Fat Removal pan catches dripping excess oils" },
      { label: "Cooking presets", value: "7 smart touchscreen quick-select presets for snack cooking" },
      { label: "Power index", value: "2000W high density heat system (No preheating needed)" },
      { label: "Heat scope", value: "100°F to 400°F adjustable thermostat controller" },
      { label: "Coating type", value: "QuickClean non-stick scratch-repelling interior baskets" },
      { label: "App guide", value: "Syncs with Philips NutriU recipe app directory" }
    ],
    pros: [
      "Fries food to perfect crispy golden texture without any messy grease splash",
      "High powered convection cooks raw meals twice as fast as standard ovens",
      "Removable non-stick basket is fully dishwasher friendly"
    ],
    cons: [
      "Convection fan produces a hum noise when operating inside tight kitchens",
      "Power cord length is relatively short for far away sockets"
    ]
  }
];
