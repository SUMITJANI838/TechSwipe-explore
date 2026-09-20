/**
 * TechSwipe Global Market Electronics Catalog Feed
 * Comprehensive dataset covering live consumer & workstation electronics across all 8 categories.
 */

const EXTENDED_MARKET_CATALOG = [
  // ==========================================
  // 1. LAPTOPS (Windows & Mac OS)
  // ==========================================
  {
    name: "MacBook Pro 16 M4 Max",
    brand: "Apple",
    category: "Laptops",
    price: 3999,
    cpu: "Apple M4 Max (16-core CPU, 40-core GPU, 16-core Neural Engine)",
    ram: "64GB Unified Memory (546 GB/s bandwidth)",
    storage: "2TB NVMe SSD (High-Speed Controller)",
    graphics: "40-core Apple GPU (Hardware Ray Tracing & Mesh Shading)",
    screen: "16.2\" Liquid Retina XDR 120Hz Nano-Texture (1600 nits Peak HDR)",
    idealFor: ["Local AI Model Training", "8K ProRes Scrubbing", "Game Development", "Architectural 3D"],
    vibeKeywords: ["m4-max", "nano-texture", "thunderbolt-5", "silent-workstation", "unified-memory"],
    ecosystem: "Apple",
    badge: "M4 Max Ultimate",
    pros: ["Fastest mobile silicon on earth", "Up to 128GB unified memory configs", "Nano-texture anti-glare display option", "Silent operation under load"],
    cons: ["Very high initial price point", "Unified memory and storage are factory-sealed"],
    upgradeViability: "Factory Sealed M4 Architecture (10+ Year Lifespan)"
  },
  {
    name: "MacBook Pro 14 M4 Pro",
    brand: "Apple",
    category: "Laptops",
    price: 1999,
    cpu: "Apple M4 Pro (14-core CPU, 20-core GPU)",
    ram: "24GB Unified Memory",
    storage: "512GB NVMe SSD",
    graphics: "20-core Apple GPU (Hardware RT)",
    screen: "14.2\" Liquid Retina XDR 120Hz Nano-Texture (1600 nits)",
    idealFor: ["Software Engineering", "Docker & Kubernetes", "Color Grading", "Mobile App Dev"],
    vibeKeywords: ["m4-pro", "compact-power", "120hz-xdr", "all-day-battery", "studio-sound"],
    ecosystem: "Apple",
    badge: "M4 Pro Workhorse",
    pros: ["Incredible single-core and multi-threaded throughput", "18+ hour real-world battery life", "Class-leading mini-LED display"],
    cons: ["Base model comes with 512GB storage", "Upgrades at purchase are pricey"],
    upgradeViability: "Factory Sealed Apple Silicon"
  },
  {
    name: "MacBook Air 15 M3",
    brand: "Apple",
    category: "Laptops",
    price: 1299,
    cpu: "Apple M3 (8-core CPU, 10-core GPU)",
    ram: "16GB Unified Memory",
    storage: "512GB NVMe SSD",
    graphics: "10-core Apple GPU (Hardware Ray Tracing)",
    screen: "15.3\" Liquid Retina IPS (500 nits, P3 Color)",
    idealFor: ["College", "Web Development", "Business Productivity", "Content Creation"],
    vibeKeywords: ["fanless-silent", "15-inch-air", "mag-safe", "featherlight", "p3-color"],
    ecosystem: "Apple",
    badge: "Fanless Champion",
    pros: ["Completely fanless zero-noise chassis", "Huge 15.3-inch canvas in a 1.5kg body", "Dual external display support with lid closed"],
    cons: ["Throttles slightly under sustained 100% 3D renders", "Limited port selection (2x TB/USB4)"],
    upgradeViability: "Sealed Unified Architecture"
  },
  {
    name: "MacBook Air 13 M2",
    brand: "Apple",
    category: "Laptops",
    price: 999,
    cpu: "Apple M2 (8-core CPU, 8-core GPU)",
    ram: "16GB Unified Memory",
    storage: "256GB NVMe SSD",
    graphics: "8-core Apple GPU",
    screen: "13.6\" Liquid Retina IPS (500 nits)",
    idealFor: ["Undergrad Students", "Everyday Multitasking", "Writing & Research"],
    vibeKeywords: ["budget-mac", "midnight-blue", "all-day-battery", "portable"],
    ecosystem: "Apple",
    badge: "Best Value Mac",
    pros: ["Superb value at under $1000", "Ultra-thin 11mm profile", "18-hour battery longevity"],
    cons: ["256GB base storage fills quickly", "No hardware ray tracing support"],
    upgradeViability: "Sealed Architecture"
  },
  {
    name: "Lenovo Legion Pro 7i Gen 9",
    brand: "Lenovo",
    category: "Laptops",
    price: 2799,
    cpu: "Intel Core i9-14900HX (24 Cores, 32 Threads)",
    ram: "32GB DDR5-5600MHz (2x SO-DIMM)",
    storage: "2TB NVMe PCIe 4.0 SSD (Dual M.2)",
    graphics: "NVIDIA GeForce RTX 4080 12GB GDDR6 (175W Full TGP)",
    screen: "16\" WQXGA (2560x1600) 240Hz 500 nits 100% sRGB HDR400",
    idealFor: ["Hardcore 4K Gaming", "GTA 6 Predicted Ultra", "CAD & Finite Element Analysis"],
    vibeKeywords: ["legion-coldfront", "rtx-4080-175w", "la-ai-chip", "true-strike-rgb"],
    ecosystem: "Windows",
    badge: "175W RTX 4080 Beast",
    pros: ["Full 175W unrestricted GPU wattage", "Coldfront 5.0 vapor chamber prevents throttling", "Dual upgradeable SO-DIMM and M.2 slots"],
    cons: ["Bulky 330W charging brick", "Chassis gets warm at maximum performance profile"],
    upgradeViability: "2x SO-DIMM (up to 64GB) + 2x M.2 PCIe 4.0 SSD Bays"
  },
  {
    name: "Lenovo ThinkPad X1 Carbon Gen 12",
    brand: "Lenovo",
    category: "Laptops",
    price: 1849,
    cpu: "Intel Core Ultra 7 155H (16 Cores, Intel AI Boost NPU)",
    ram: "32GB LPDDR5X-7500MHz",
    storage: "1TB PCIe Gen4 Performance NVMe SSD",
    graphics: "Intel Arc Graphics (8 Xe-cores)",
    screen: "14\" 2.8K (2880x1800) OLED 120Hz Anti-Glare (400 nits, 100% DCI-P3)",
    idealFor: ["Executive Engineering", "Cybersecurity", "Linux Workstation", "Business Travel"],
    vibeKeywords: ["carbon-fiber", "legendary-keyboard", "trackpoint", "sub-1.1kg", "enterprise-grade"],
    ecosystem: "Windows",
    badge: "Executive Standard",
    pros: ["Legendary tactile ThinkPad keyboard", "Ultra-lightweight 1.09kg carbon chassis", "Gorgeous 2.8K 120Hz OLED screen"],
    cons: ["Soldered RAM cannot be upgraded post-purchase", "Intel Arc GPU is meant for work, not heavy AAA gaming"],
    upgradeViability: "Replaceable M.2 2280 NVMe SSD + Modular Wi-Fi"
  },
  {
    name: "ASUS ROG Zephyrus G16 (2024 OLED)",
    brand: "ASUS",
    category: "Laptops",
    price: 2499,
    cpu: "Intel Core Ultra 9 185H (16 Cores, 22 Threads)",
    ram: "32GB LPDDR5X 7467MHz",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4080 12GB GDDR6 (115W TGP)",
    screen: "16\" 2.5K (2560x1600) 240Hz 0.2ms ROG Nebula OLED (G-Sync, 500 nits)",
    idealFor: ["Cinematic Gaming", "Color-Critical Video Production", "Software Engineering"],
    vibeKeywords: ["cnc-aluminum", "slash-lighting", "nebula-oled", "thin-and-light-gaming"],
    ecosystem: "Windows",
    badge: "240Hz OLED Stunner",
    pros: ["Unbelievable 240Hz 0.2ms OLED panel", "CNC milled aluminum chassis feels as premium as a MacBook", "Surprisingly loud and full 6-speaker sound system"],
    cons: ["RAM is soldered to mainboard", "115W TGP delivers slightly less raw FPS than 175W bricks"],
    upgradeViability: "Dual M.2 PCIe 4.0 SSD Slots (1 Open for Expansion)"
  },
  {
    name: "ASUS ROG Strix SCAR 18",
    brand: "ASUS",
    category: "Laptops",
    price: 3699,
    cpu: "Intel Core i9-14900HX (24 Cores, 5.8GHz Boost)",
    ram: "64GB DDR5-5600MHz",
    storage: "2TB + 2TB PCIe 4.0 NVMe in RAID 0",
    graphics: "NVIDIA GeForce RTX 4090 16GB GDDR6 (175W Full Power)",
    screen: "18\" QHD+ (2560x1600) 240Hz Mini-LED (1100 nits Peak, 2000+ Dimming Zones)",
    idealFor: ["Maximum Settings 4K Gaming", "Unreal Engine 5 Dev", "Scientific Simulation"],
    vibeKeywords: ["rtx-4090", "18-inch-mini-led", "tri-fan-liquid-metal", "desktop-replacement"],
    ecosystem: "Windows",
    badge: "RTX 4090 Monster",
    pros: ["Peak mobile gaming frame rates achievable today", "Stunning 18-inch 1100-nit Mini-LED display", "Conductonaut Extreme Liquid Metal on CPU and GPU"],
    cons: ["Massive size and 3.1kg weight", "Fan noise reaches 50dB under Turbo Profile"],
    upgradeViability: "Fully accessible 2x SO-DIMM + Dual PCIe 4.0 M.2 bays"
  },
  {
    name: "ASUS ROG Strix G16 (2025)",
    brand: "ASUS",
    category: "Laptops",
    price: 1899,
    cpu: "Intel Core i7-14650HX (16 Cores, 24 Threads)",
    ram: "16GB DDR5-5600MHz",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4070 8GB GDDR6 (140W)",
    screen: "16\" QHD+ 240Hz 3ms ROG Nebula Display",
    idealFor: ["Competitive Esports", "College Engineering", "AAA 1440p Gaming"],
    vibeKeywords: ["rtx-4070", "nebula-240hz", "tri-fan-cooling", "aura-sync"],
    ecosystem: "Windows",
    badge: "1440p Sweet Spot",
    pros: ["High-power 140W RTX 4070", "Tri-fan cooling prevents thermal throttling", "240Hz Nebula screen is responsive and vibrant"],
    cons: ["Chassis incorporates polymer elements", "Stock 16GB RAM benefits from eventual 32GB upgrade"],
    upgradeViability: "Dual SO-DIMM Slots (Up to 64GB) + Open M.2 Bay"
  },
  {
    name: "Alienware m18 R2 Gaming Laptop",
    brand: "Dell",
    category: "Laptops",
    price: 2799,
    cpu: "Intel Core i9-14900HX (24 Cores)",
    ram: "32GB DDR5-5600MHz",
    storage: "2TB NVMe PCIe 4.0 SSD",
    graphics: "NVIDIA GeForce RTX 4080 12GB GDDR6 (175W)",
    screen: "18\" QHD+ (2560x1600) 165Hz 3ms ComfortView Plus",
    idealFor: ["Extreme 4K Gaming", "Desktop Replacement", "Heavy 3D CAD"],
    vibeKeywords: ["alienware-cryotech", "quad-fans", "cherry-mx", "18-inch-beast"],
    ecosystem: "Windows",
    badge: "Alienware Flagship",
    pros: ["Vast 18-inch thermal footprint keeps components cool", "Element 31 gallium-silicone thermal interface", "Optional CherryMX ultra-low profile mechanical keys"],
    cons: ["Very heavy at 4.2kg", "Minimal battery endurance away from outlet"],
    upgradeViability: "2x SO-DIMM + Quad M.2 NVMe Slots (up to 9TB total)"
  },
  {
    name: "Dell XPS 16 (9640)",
    brand: "Dell",
    category: "Laptops",
    price: 2699,
    cpu: "Intel Core Ultra 9 185H (16 Cores)",
    ram: "32GB LPDDR5X 7467MHz",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4070 8GB GDDR6 (60W TGP)",
    screen: "16.3\" 4K+ (3840x2400) OLED Touch 120Hz (100% DCI-P3, 400 nits)",
    idealFor: ["Executive Content Creation", "Architectural Presentation", "Executive Coding"],
    vibeKeywords: ["seamless-glass-touchpad", "4k-oled-infinityedge", "cnc-aluminum", "minimalist"],
    ecosystem: "Windows",
    badge: "Minimalist Workstation",
    pros: ["Gorgeous 4K+ OLED borderless display", "Invisible haptic glass touchpad looks breathtaking", "Strong audio fidelity from 10W quad speakers"],
    cons: ["Capacitive touch function row lacks physical key travel", "GPU is limited to 60W for sleek thermal limits"],
    upgradeViability: "Replaceable M.2 2280 NVMe SSD"
  },
  {
    name: "Dell XPS 14 (9440)",
    brand: "Dell",
    category: "Laptops",
    price: 1999,
    cpu: "Intel Core Ultra 7 155H (16 Cores)",
    ram: "16GB LPDDR5X",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4050 6GB GDDR6 (30W)",
    screen: "14.5\" 3.2K (3200x2000) OLED Touch 120Hz (Gorilla Glass 3)",
    idealFor: ["Mobile Creative Work", "Business Professionals", "Light Video Editing"],
    vibeKeywords: ["compact-luxury", "haptic-glass", "3.2k-oled", "clean-design"],
    ecosystem: "Windows",
    badge: "Compact Luxury",
    pros: ["Featherweight luxury feel in a 14-inch form factor", "Vibrant 3.2K 120Hz OLED touch panel", "Great port flexibility with 3x Thunderbolt 4"],
    cons: ["30W RTX 4050 is entry-level for gaming", "Zero USB-A ports without dongle"],
    upgradeViability: "1x M.2 2280 PCIe Gen 4 SSD Slot"
  },
  {
    name: "Razer Blade 16 (2024)",
    brand: "Razer",
    category: "Laptops",
    price: 2999,
    cpu: "Intel Core i9-14900HX (24 Cores)",
    ram: "32GB DDR5-5600MHz",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4080 12GB GDDR6 (175W)",
    screen: "16\" Dual-Mode Mini-LED (UHD+ 120Hz / FHD+ 240Hz)",
    idealFor: ["Pro Esports & 4K Creators", "Hybrid Gaming", "Game Engine Development"],
    vibeKeywords: ["dual-mode-mini-led", "t6-cnc-aluminum", "anti-fingerprint", "razer-synapse"],
    ecosystem: "Windows",
    badge: "Dual-Mode Mini-LED",
    pros: ["Hardware switch between 4K 120Hz creator mode and 240Hz esports mode", "T6 anodized aluminum chassis has zero flex", "Vapor chamber cooling covers 90% of mainboard"],
    cons: ["High price premium", "AC adapter port is proprietary L-shape"],
    upgradeViability: "2x SO-DIMM (up to 96GB) + 2x M.2 NVMe Slots"
  },
  {
    name: "Razer Blade 14 (2024)",
    brand: "Razer",
    category: "Laptops",
    price: 2399,
    cpu: "AMD Ryzen 9 8945HS (8 Cores, 16 Threads with Ryzen AI)",
    ram: "32GB DDR5-5600MHz (Upgradeable SO-DIMM)",
    storage: "1TB NVMe PCIe 4.0 SSD",
    graphics: "NVIDIA GeForce RTX 4070 8GB GDDR6 (140W)",
    screen: "14\" QHD+ (2560x1600) 240Hz 16:10 (100% DCI-P3)",
    idealFor: ["On-The-Go Gaming", "Engineering Labs", "Student Power Users"],
    vibeKeywords: ["14-inch-powerhouse", "upgradeable-ram", "ryzen-ai", "cnc-mercury"],
    ecosystem: "Windows",
    badge: "Ultraportable King",
    pros: ["Rare 14-inch laptop with user-upgradeable dual SO-DIMM RAM", "Full 140W RTX 4070 in a 17.9mm slim shell", "AMD Ryzen 8945HS efficiency yields good battery life"],
    cons: ["Premium price tier", "Gets warm on the underside during prolonged heavy loads"],
    upgradeViability: "2x SO-DIMM Slots (up to 64GB) + 1x M.2 2280 Slot"
  },
  {
    name: "HP Omen Transcend 14",
    brand: "HP",
    category: "Laptops",
    price: 1599,
    cpu: "Intel Core Ultra 7 155H (16 Cores)",
    ram: "16GB LPDDR5X-7467MHz",
    storage: "1TB PCIe 4.0 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4060 8GB GDDR6",
    screen: "14\" 2.8K (2880x1800) OLED 120Hz 0.2ms (IMAX Enhanced)",
    idealFor: ["College Student Gamers", "Creative Writing", "Casual AAA Gaming"],
    vibeKeywords: ["pudding-keycaps", "hyperx-audio", "oled-120hz", "lightweight-1.6kg"],
    ecosystem: "Windows",
    badge: "IMAX OLED 14",
    pros: ["Vibrant pudding keycaps with translucent border RGB", "True 120Hz 0.2ms OLED display with IMAX Enhanced certification", "Integrated HyperX ultra-low latency wireless audio module"],
    cons: ["RTX 4060 runs at lower wattage to preserve slim thermals", "RAM is non-upgradeable"],
    upgradeViability: "1x M.2 2280 NVMe SSD Slot"
  },
  {
    name: "Framework Laptop 16 DIY",
    brand: "Framework",
    category: "Laptops",
    price: 1799,
    cpu: "AMD Ryzen 7 7840HS (8 Cores, 16 Threads)",
    ram: "32GB DDR5-5600MHz (Modular SO-DIMM)",
    storage: "1TB NVMe PCIe 4.0 SSD",
    graphics: "Modular AMD Radeon RX 7700S 8GB (Expansion Bay System)",
    screen: "16\" 2560x1600 165Hz 100% DCI-P3 Matte Display",
    idealFor: ["Open Source Enthusiasts", "Hardware Hackers", "Sustainable Engineering"],
    vibeKeywords: ["right-to-repair", "modular-gpu", "customizable-ports", "qr-code-repairable"],
    ecosystem: "Windows",
    badge: "100% Modular DIY",
    pros: ["100% user-repairable with included screwdriver", "Modular graphics expansion bay can be swapped in future years", "Customizable expansion cards (USB-C, HDMI, MicroSD)"],
    cons: ["Thicker chassis than unibody glued competitors", "Speaker acoustics are average"],
    upgradeViability: "Everything is upgradeable: CPU motherboard, GPU module, RAM, SSD, Screen, Battery"
  },
  {
    name: "Surface Laptop 7 (Snapdragon X Elite)",
    brand: "Microsoft",
    category: "Laptops",
    price: 1399,
    cpu: "Qualcomm Snapdragon X Elite (12 Cores, 45 TOPS NPU)",
    ram: "16GB LPDDR5X",
    storage: "512GB Removable Gen4 SSD",
    graphics: "Qualcomm Adreno GPU",
    screen: "13.8\" PixelSense Flow 120Hz Touch (2304x1536)",
    idealFor: ["All-Day Battery Life", "CoPilot+ AI Workloads", "Business Professionals"],
    vibeKeywords: ["snapdragon-x-elite", "copilot-plus", "20-hour-battery", "haptic-touchpad"],
    ecosystem: "Windows",
    badge: "ARM Battery Legend",
    pros: ["Unprecedented 20+ hour battery life on Windows", "Runs completely cool and quiet", "Smooth 120Hz PixelSense touch display"],
    cons: ["Some legacy x86 kernel drivers and anti-cheat games have compatibility limits", "GPU is built for productivity rather than heavy AAA gaming"],
    upgradeViability: "Removable M.2 2230 NVMe SSD Hatch on base"
  },

  // ==========================================
  // 2. SMARTPHONES (iOS & Android)
  // ==========================================
  {
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Smartphones",
    price: 1199,
    cpu: "Apple A18 Pro (3nm 2nd Gen, 6-core CPU, 6-core GPU)",
    ram: "8GB Unified LPDDR5X",
    storage: "256GB NVMe",
    graphics: "Apple 6-core GPU (Hardware Ray Tracing with 2x Neural Accel)",
    screen: "6.9\" Super Retina XDR OLED 120Hz ProMotion (2000 nits Peak, Ceramic Shield 2)",
    idealFor: ["4K 120fps ProRes Video", "Mobile Gaming (Death Stranding/Resident Evil)", "All-Day Power"],
    vibeKeywords: ["camera-control-button", "grade-5-titanium", "4k120-prores", "a18-pro", "thinnest-borders"],
    ecosystem: "Apple",
    badge: "Titanium Pro Max",
    pros: ["Industry-leading 4K 120fps Dolby Vision video recording", "New tactile Camera Control button with haptic slide zoom", "Best battery life ever recorded in an iPhone"],
    cons: ["Slower wired charging speeds compared to Chinese rivals", "Camera module has a noticeable table wobble"],
    upgradeViability: "7+ Years iOS Platform Support & Security Updates"
  },
  {
    name: "iPhone 16",
    brand: "Apple",
    category: "Smartphones",
    price: 799,
    cpu: "Apple A18 (3nm, 6-core CPU, 5-core GPU)",
    ram: "8GB Unified LPDDR5X",
    storage: "128GB NVMe",
    graphics: "Apple 5-core GPU (Hardware RT)",
    screen: "6.1\" Super Retina XDR OLED (2000 nits, Ceramic Shield Gen 2)",
    idealFor: ["Everyday Apple Users", "Apple Intelligence AI", "Casual Photography"],
    vibeKeywords: ["action-button", "camera-control", "apple-intelligence", "vibrant-colors"],
    ecosystem: "Apple",
    badge: "Apple Intelligence Ready",
    pros: ["Action Button + Camera Control included on non-Pro model", "8GB RAM fully supports Apple Intelligence on-device models", "Vibrant infused glass colorways"],
    cons: ["Display refresh rate is still 60Hz", "Base storage starts at 128GB"],
    upgradeViability: "7 Years Apple Software Support"
  },
  {
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 1299,
    cpu: "Qualcomm Snapdragon 8 Elite for Galaxy (4.47GHz Extreme Cores)",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 830 GPU (Full Hardware RT & Mesh Shading)",
    screen: "6.86\" Dynamic AMOLED 2X 120Hz Flat (Gorilla Armor 2 Anti-Reflective, 3200 nits)",
    idealFor: ["Executive Note-Taking", "100x Space Zoom", "Mobile Multitasking", "Heavy 3D Gaming"],
    vibeKeywords: ["s-pen-silo", "anti-reflective-glass", "snapdragon-8-elite", "titanium-frame", "7-years-os"],
    ecosystem: "Android",
    badge: "Ultra Productivity King",
    pros: ["Anti-reflective Gorilla Armor glass cuts 75% of screen glare", "Built-in S-Pen silo with zero latency writing", "Snapdragon 8 Elite yields chart-topping Android benchmark scores"],
    cons: ["Very square corners can dig into palm during one-handed use", "Large physical footprint"],
    upgradeViability: "7 Years Full Android OS Upgrades & Security Patches"
  },
  {
    name: "Samsung Galaxy Z Fold 6",
    brand: "Samsung",
    category: "Smartphones",
    price: 1899,
    cpu: "Snapdragon 8 Gen 3 for Galaxy",
    ram: "12GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 750",
    screen: "7.6\" Dynamic AMOLED 2X 120Hz Foldable + 6.3\" Cover Screen (2600 nits)",
    idealFor: ["Stock Traders", "Mobile Spreadsheet Editors", "Multitasking Power Users"],
    vibeKeywords: ["foldable-productivity", "dual-screen", "samsung-dex", "flex-mode"],
    ecosystem: "Android",
    badge: "Foldable Powerhouse",
    pros: ["Refined boxier hinge is significantly lighter and thinner", "Unmatched multi-window split screen software", "IP48 water resistance rating"],
    cons: ["Camera hardware is largely unchanged from Fold 5", "High purchase price"],
    upgradeViability: "7 Years Android OS Upgrades"
  },
  {
    name: "Google Pixel 9 Pro XL",
    brand: "Google",
    category: "Smartphones",
    price: 1099,
    cpu: "Google Tensor G4 (Titan M2 Security Coprocessor)",
    ram: "16GB LPDDR5X",
    storage: "256GB UFS 3.1",
    graphics: "Mali-G715",
    screen: "6.8\" Super Actua LTPO OLED 1-120Hz (3000 nits Peak)",
    idealFor: ["Mobile Photographers", "Gemini Live Voice AI", "Pure Android Experience"],
    vibeKeywords: ["gemini-nano", "pixel-camera-bar", "clean-android", "magic-editor", "7-years-updates"],
    ecosystem: "Android",
    badge: "AI Photography Stunner",
    pros: ["Unmatched point-and-shoot camera consistency and skin tones", "Gemini Live conversational multimodal AI with low latency", "Sleek flat-edge polished design with matte glass back"],
    cons: ["Tensor G4 benchmarks lower in synthetic 3D tests than Snapdragon 8 Elite", "Charging speed is modest at 37W max"],
    upgradeViability: "7 Years Full Android OS Upgrades & Monthly Feature Drops"
  },
  {
    name: "Google Pixel 9 Pro Fold",
    brand: "Google",
    category: "Smartphones",
    price: 1799,
    cpu: "Google Tensor G4 (Titan M2 Coprocessor)",
    ram: "16GB LPDDR5X",
    storage: "256GB UFS 3.1",
    graphics: "Mali-G715",
    screen: "8.0\" Super Actua LTPO OLED 120Hz (2700 nits) + 6.3\" Normal Outer Display",
    idealFor: ["Gemini Multimodal Foldable AI", "Dual Canvas Productivity", "Reading & Media"],
    vibeKeywords: ["thinnest-foldable-na", "8-inch-inner-canvas", "fluid-friction-hinge"],
    ecosystem: "Android",
    badge: "AI Foldable Flagship",
    pros: ["Cover display has a standard 20:9 comfortable smartphone ratio", "Colossal 8.0-inch inner canvas is the largest in North America", "Folds completely flat with IPX8 water protection"],
    cons: ["Inner display bezels are slightly wider than Galaxy Fold", "Premium cost"],
    upgradeViability: "7 Years Full OS & Feature Drops Guaranteed"
  },
  {
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Smartphones",
    price: 899,
    cpu: "Qualcomm Snapdragon 8 Elite (3nm)",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 830 GPU",
    screen: "6.82\" 2K Oriental BOE X2 OLED 120Hz (4500 nits peak, Glove Touch)",
    idealFor: ["High-FPS Mobile Gaming", "All-Day Heavy Commuters", "Ultra-Fast Charging"],
    vibeKeywords: ["6000mah-glacier-battery", "100w-supervooc", "4500-nits", "hasselblad-50mp"],
    ecosystem: "Android",
    badge: "6000mAh Battery Beast",
    pros: ["Immense 6,000mAh silicon-carbon battery lasts 2 full days", "100W wired + 50W magnetic wireless charging (0 to 100% in 34 mins)", "4,500 nit BOE X2 display supports wet-hand and glove touch"],
    cons: ["Camera tuning is punchy rather than cinema-neutral", "Chunky circular camera housing"],
    upgradeViability: "5 Years Major Android Updates + 6 Years Security"
  },
  {
    name: "OnePlus Open (Foldable)",
    brand: "OnePlus",
    category: "Smartphones",
    price: 1499,
    cpu: "Qualcomm Snapdragon 8 Gen 2",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 740",
    screen: "7.82\" Flexi-fluid LTPO3 120Hz (2800 nits) + 6.31\" Cover",
    idealFor: ["Open Canvas Multitasking", "Mobile Photography", "Premium Media"],
    vibeKeywords: ["open-canvas", "near-invisible-crease", "hasselblad-t-core", "lightweight-fold"],
    ecosystem: "Android",
    badge: "Crease-Free Foldable",
    pros: ["Virtually imperceptible screen crease", "Open Canvas window management is the best on any foldable", "Top-tier Hasselblad periscope zoom camera"],
    cons: ["No wireless charging capability", "IPX4 splash resistance rather than full submersion"],
    upgradeViability: "4 Years Major Android Upgrades"
  },
  {
    name: "ASUS ROG Phone 9 Pro",
    brand: "ASUS",
    category: "Smartphones",
    price: 1199,
    cpu: "Qualcomm Snapdragon 8 Elite (X-Mode Thermal Overclock)",
    ram: "24GB LPDDR5X",
    storage: "1TB UFS 4.0",
    graphics: "Adreno 830 (185Hz Refresh Rate Engine)",
    screen: "6.78\" Samsung E6 AMOLED 185Hz (2500 nits, AniMe Matrix LED rear)",
    idealFor: ["Competitive Mobile Esports", "Genshin Impact & Warzone Max FPS", "AirTrigger Gaming"],
    vibeKeywords: ["185hz-display", "air-triggers", "anime-vision-led", "dual-usb-c-ports"],
    ecosystem: "Android",
    badge: "185Hz Esports Weapon",
    pros: ["First 185Hz mobile display on the market", "Ultrasonic AirTriggers act like console shoulder buttons", "Rear AniMe Vision Mini-LED matrix displays custom retro animations"],
    cons: ["Thick and heavy gamer aesthetics", "Camera performance is secondary to raw compute"],
    upgradeViability: "4 Years OS Upgrades + AeroActive Cooler 9 Compatibility"
  },
  {
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    category: "Smartphones",
    price: 1299,
    cpu: "Snapdragon 8 Gen 3",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 750",
    screen: "6.73\" LTPO AMOLED 120Hz (3000 nits, 12-bit Dolby Vision)",
    idealFor: ["Professional Mobile Street Photography", "Leica Color Grading", "Macro Photography"],
    vibeKeywords: ["leica-quad-50mp", "1-inch-lyt900-sensor", "stepless-variable-aperture"],
    ecosystem: "Android",
    badge: "1-Inch Leica Cam",
    pros: ["True 1-inch Sony LYT-900 camera sensor with stepless f/1.63-f/4.0 mechanical aperture", "Quad 50MP cameras across all focal lengths", "Includes optional photographer grip with two-stage shutter button"],
    cons: ["Camera ring is massive and alters device center of gravity", "Global software skin requires customization"],
    upgradeViability: "4 Years Major Android OS Updates"
  },

  // ==========================================
  // 3. TABLETS
  // ==========================================
  {
    name: "iPad Pro 13\" M4",
    brand: "Apple",
    category: "Tablets",
    price: 1299,
    cpu: "Apple M4 (9-core CPU, 10-core GPU, 38 TOPS Neural Engine)",
    ram: "16GB Unified Memory",
    storage: "1TB NVMe SSD",
    graphics: "10-core Apple GPU (Hardware Mesh Shading & Ray Tracing)",
    screen: "13.0\" Ultra Retina XDR Tandem OLED 120Hz (1000 nits full screen, 1600 nits HDR)",
    idealFor: ["Digital Artists (Procreate)", "DaVinci Resolve Editing", "Logic Pro Audio", "CAD Viewing"],
    vibeKeywords: ["tandem-oled", "5.1mm-thinnest-apple", "apple-pencil-pro", "m4-beast"],
    ecosystem: "Apple",
    badge: "Tandem OLED Pro",
    pros: ["Thinnest Apple product ever made at just 5.1mm", "Revolutionary Tandem OLED delivers deep blacks with 1,000 nits sustained brightness", "Apple Pencil Pro barrel roll and squeeze haptics"],
    cons: ["iPadOS limits some desktop window workflows", "Magic Keyboard and Pencil Pro are costly extras"],
    upgradeViability: "Apple Silicon Long-Life Platform (8+ Years)"
  },
  {
    name: "iPad Air 13\" M2",
    brand: "Apple",
    category: "Tablets",
    price: 799,
    cpu: "Apple M2 (8-core CPU, 10-core GPU)",
    ram: "8GB Unified Memory",
    storage: "128GB NVMe",
    graphics: "10-core GPU",
    screen: "12.9\" Liquid Retina IPS (600 nits, P3 Wide Color)",
    idealFor: ["College Lecture Notes", "Sheet Music Reading", "Affordable Big-Canvas Productivity"],
    vibeKeywords: ["13-inch-canvas", "m2-performance", "landscape-camera", "budget-large-screen"],
    ecosystem: "Apple",
    badge: "Big Screen Air",
    pros: ["First time getting a huge 13-inch iPad screen under $800", "Desktop-grade M2 processor", "Landscape centered FaceTime camera with Center Stage"],
    cons: ["Display is 60Hz instead of 120Hz ProMotion", "128GB base storage"],
    upgradeViability: "6+ Years iPadOS Support"
  },
  {
    name: "iPad Mini 7 (A17 Pro)",
    brand: "Apple",
    category: "Tablets",
    price: 499,
    cpu: "Apple A17 Pro (6-core CPU, 5-core GPU)",
    ram: "8GB Unified Memory",
    storage: "128GB NVMe",
    graphics: "5-core Apple GPU (Hardware RT)",
    screen: "8.3\" Liquid Retina IPS (500 nits, Anti-Reflective)",
    idealFor: ["Pilot Flight Bags", "Medical Field Rounds", "E-Book Reading & Note-Taking"],
    vibeKeywords: ["pocket-power", "a17-pro", "pencil-pro-support", "one-handed-tablet"],
    ecosystem: "Apple",
    badge: "Pocket Rocket",
    pros: ["Compact 8.3-inch size fits in lab coat pockets", "A17 Pro chip with 8GB RAM supports Apple Intelligence", "Full Apple Pencil Pro hover and barrel roll compatibility"],
    cons: ["Screen remains 60Hz refresh rate", "Jelly scroll is improved but still detectable on high-speed sweeps"],
    upgradeViability: "6 Years Apple Software Updates"
  },
  {
    name: "Samsung Galaxy Tab S10 Ultra",
    brand: "Samsung",
    category: "Tablets",
    price: 1199,
    cpu: "MediaTek Dimensity 9300+ (4nm All-Big-Core)",
    ram: "12GB LPDDR5X",
    storage: "512GB UFS 4.0 (MicroSD expandable up to 1.5TB)",
    graphics: "Immortalis-G720 MC12",
    screen: "14.6\" Dynamic AMOLED 2X 120Hz Anti-Reflective (Gorilla Glass)",
    idealFor: ["Desktop Replacement via DeX", "Architectural Blueprints", "Split Screen Productivity"],
    vibeKeywords: ["14.6-inch-giant", "anti-reflective-coating", "s-pen-in-box", "samsung-dex-wireless"],
    ecosystem: "Android",
    badge: "14.6\" Giant Canvas",
    pros: ["Massive 14.6-inch anti-reflective AMOLED panel eliminates office lamp reflections", "S-Pen stylus included in box at no extra charge", "MicroSD expansion slot allows cheap storage upgrades"],
    cons: ["Very large to use comfortably without a desk or lap rest", "Keyboard cover sold separately"],
    upgradeViability: "MicroSD Slot (up to 1.5TB) + 7 Years OS Updates"
  },
  {
    name: "Microsoft Surface Pro 11 (Copilot+ OLED)",
    brand: "Microsoft",
    category: "Tablets",
    price: 1499,
    cpu: "Qualcomm Snapdragon X Elite (12 Cores, 45 TOPS NPU)",
    ram: "16GB LPDDR5X",
    storage: "512GB Removable SSD",
    graphics: "Qualcomm Adreno GPU",
    screen: "13\" PixelSense Flow OLED 120Hz (2880x1920, HDR)",
    idealFor: ["Mobile 2-in-1 Windows", "Field Engineers", "Handwritten Mathematics (OneNote)"],
    vibeKeywords: ["surface-flex-keyboard", "oled-120hz", "snapdragon-x-elite", "kickstand-king"],
    ecosystem: "Windows",
    badge: "2-in-1 OLED Pioneer",
    pros: ["True OLED display on a Surface Pro with rich infinite contrast", "Surface Flex keyboard works detached via Bluetooth", "Fast Snapdragon X Elite architecture delivers all-day battery life"],
    cons: ["Keyboard and Slim Pen 2 are expensive add-ons", "Arm64 translation on niche legacy peripherals"],
    upgradeViability: "User-Replaceable M.2 2230 SSD Hatch"
  },

  // ==========================================
  // 4. AUDIO (Headphones, IEMs & Earbuds)
  // ==========================================
  {
    name: "Sony WH-1000XM5 Noise Canceling Headphones",
    brand: "Sony",
    category: "Audio",
    price: 399,
    cpu: "Integrated Processor V1 + HD Noise Cancelling QN1",
    ram: "Embedded DSP",
    storage: "Firmware Core",
    graphics: "None",
    screen: "30mm Precision Carbon Fiber Drivers (LDAC Hi-Res Wireless)",
    idealFor: ["Frequent Airline Travelers", "Open Office Work", "Audiophiles Commuting"],
    vibeKeywords: ["industry-leading-anc", "30-hr-battery", "ldac-hi-res", "multipoint-bluetooth"],
    ecosystem: "Universal",
    badge: "ANC Champion",
    pros: ["Gold standard adaptive noise cancelling across low and high frequencies", "30 hours of battery life with 3-minute quick charge for 3 hours playback", "Crystal clear 8-microphone voice isolation for Zoom calls"],
    cons: ["Ear cups do not fold inwards like older XM4", "Automatic ANC optimization cannot be forced to 100% manually"],
    upgradeViability: "Replaceable Earpads via 3rd Party"
  },
  {
    name: "Apple AirPods Max (USB-C)",
    brand: "Apple",
    category: "Audio",
    price: 549,
    cpu: "Dual Apple H1 Audio Processors (1 per ear cup)",
    ram: "Computational Audio Core",
    storage: "Firmware Memory",
    graphics: "None",
    screen: "40mm Apple-Designed Dynamic Drivers (Lossless Audio over USB-C)",
    idealFor: ["Apple Ecosystem Lovers", "Spatial Audio Movie Viewing", "Home Studio Listening"],
    vibeKeywords: ["usb-c-lossless", "breathable-mesh-canopy", "digital-crown", "spatial-audio-head-tracking"],
    ecosystem: "Apple",
    badge: "Luxury Spatial Sound",
    pros: ["Superb computational spatial audio with dynamic head tracking", "Stainless steel telescoping arms and anodized aluminum ear cups", "Lossless audio playback when wired via USB-C cable"],
    cons: ["Smart Case offers minimal travel protection", "Heavier than polymer competitors at 385 grams"],
    upgradeViability: "Magnetically Detachable & Swappable Ear Cushions"
  },
  {
    name: "Bose QuietComfort Ultra Headphones",
    brand: "Bose",
    category: "Audio",
    price: 429,
    cpu: "Custom Bose Immersion DSP",
    ram: "Embedded",
    storage: "Onboard Firmware",
    graphics: "None",
    screen: "35mm Bio-Cellulose Transducers with CustomTune",
    idealFor: ["Long Haul Flights", "Sensitive Ears", "Immersive Audio Listening"],
    vibeKeywords: ["bose-immersive-audio", "custom-tune", "foldable-earcups", "supreme-comfort"],
    ecosystem: "Universal",
    badge: "King of Comfort",
    pros: ["Most comfortable over-ear clamp force and headband padding on market", "CustomTune calibrates audio and ANC specifically to your ear canal acoustic resonance", "Earcups fold completely flat into compact hardshell case"],
    cons: ["Immersive Audio spatial mode drains battery faster (18 hrs vs 24 hrs)", "Bose app is sometimes slow to re-pair"],
    upgradeViability: "OEM & Aftermarket Replacement Pads"
  },
  {
    name: "Sennheiser Momentum 4 Wireless",
    brand: "Sennheiser",
    category: "Audio",
    price: 349,
    cpu: "Sennheiser Audiophile DSP (aptX Adaptive, AAC)",
    ram: "Embedded",
    storage: "Firmware",
    graphics: "None",
    screen: "42mm Audiophile-Grade Transducers (6Hz - 22kHz)",
    idealFor: ["Audiophile Commuters", "Marathon Listening Sessions", "Acoustic & Jazz Music"],
    vibeKeywords: ["60-hour-battery", "42mm-transducers", "audiophile-soundstage", "aptx-adaptive"],
    ecosystem: "Universal",
    badge: "60-Hour Battery King",
    pros: ["Astounding 60-hour battery life with ANC on", "Rich, open, warm audiophile acoustic tuning", "aptX Adaptive high-bitrate wireless support"],
    cons: ["Touch controls on right ear cup take a few days to master", "ANC is slightly behind Sony and Bose in extreme airplane cabin rumble"],
    upgradeViability: "User Replaceable Headband Pad & Ear Cushions"
  },
  {
    name: "Apple AirPods Pro 2 (USB-C)",
    brand: "Apple",
    category: "Audio",
    price: 249,
    cpu: "Apple H2 Headphone Silicon",
    ram: "Embedded Computational Audio",
    storage: "Case MagSafe Firmware",
    graphics: "None",
    screen: "Custom High-Excursion Apple Driver with Low-Distortion Amplifier",
    idealFor: ["Everyday Pocket Carry", "Gym Workouts", "Hearing Aid Clinical Grade Feature"],
    vibeKeywords: ["h2-chip", "adaptive-audio", "transparency-mode", "magsafe-speaker-case", "hearing-aid-certified"],
    ecosystem: "Apple",
    badge: "Everyday Essential",
    pros: ["World-class Transparency mode feels completely natural", "FDA-cleared over-the-counter clinical Hearing Aid capability", "MagSafe case includes Precision Finding speaker and lanyard loop"],
    cons: ["Ear tips are silicone proprietary oval fit", "Full feature set requires iPhone"],
    upgradeViability: "4 Pairs of Silicone Ear Tips (XS, S, M, L) in box"
  },
  {
    name: "Sony WF-1000XM5 True Wireless Earbuds",
    brand: "Sony",
    category: "Audio",
    price: 299,
    cpu: "Integrated Processor V2 + HD Noise Cancelling QN2e",
    ram: "Embedded",
    storage: "Firmware Memory",
    graphics: "None",
    screen: "8.4mm Dynamic Driver X (LDAC Hi-Res Audio Wireless)",
    idealFor: ["Commuters", "Hi-Res Audio on Android", "Compact Pocket Carry"],
    vibeKeywords: ["dynamic-driver-x", "polyurethane-foam-tips", "ldac", "bone-conduction-mic"],
    ecosystem: "Universal",
    badge: "Hi-Res In-Ear King",
    pros: ["Noise isolation foam tips block massive high-frequency chatter", "LDAC codec delivers 990kbps wireless audio stream", "Bone conduction sensors ensure speech clarity in wind"],
    cons: ["Glossy outer edge can be slippery when removing from charging case", "Foam tips require replacement after 9-12 months of heavy sweat"],
    upgradeViability: "Replaceable Noise Isolation Foam Tips"
  },
  {
    name: "Bose QuietComfort Ultra Earbuds",
    brand: "Bose",
    category: "Audio",
    price: 299,
    cpu: "Bose CustomTune Audio DSP",
    ram: "Embedded",
    storage: "Firmware Core",
    graphics: "None",
    screen: "Acoustic Immersion Transducers",
    idealFor: ["Gym Workouts", "Public Transit", "Noisy Coffee Shops"],
    vibeKeywords: ["stability-bands", "customtune", "deep-anc", "immersive-audio"],
    ecosystem: "Universal",
    badge: "Top In-Ear ANC",
    pros: ["Strongest in-ear active noise cancellation in the industry", "Independent stability band fit system stays locked in ear during running", "CustomTune sound calibration"],
    cons: ["Case does not include native wireless charging without optional sleeve", "Occasional micro-stutter when switching multipoint sources"],
    upgradeViability: "3 Fit Kit Tip Sizes + 3 Stability Band Sizes"
  },
  {
    name: "Sennheiser HD 660S2 Open-Back Headphones",
    brand: "Sennheiser",
    category: "Audio",
    price: 499,
    cpu: "Passive Wired Studio Monitors",
    ram: "None",
    storage: "None",
    graphics: "None",
    screen: "38mm High-Precision Vented Transducers (300 Ohm)",
    idealFor: ["Music Production", "Critical Mastering", "Late Night Audiophile Listening"],
    vibeKeywords: ["open-back", "300-ohm", "extended-sub-bass", "breathable-velour", "balanced-4.4mm"],
    ecosystem: "Universal",
    badge: "Studio Reference",
    pros: ["Open-back acoustic design creates holographic soundstage width", "Enhanced 300-ohm voice coil improves sub-bass extension over HD 650", "Velour ear cushions allow all-day listening without ear fatigue"],
    cons: ["Open-back leaks sound outward and lets in room noise", "Requires dedicated DAC/headphone amplifier to power 300 ohm impedance"],
    upgradeViability: "Detachable Oxygen-Free Copper Cables + Swappable Velour Pads"
  },

  // ==========================================
  // 5. PC & GPUS (Components, Desktop Towers & Hand-Built Workstations)
  // ==========================================
  {
    name: "NVIDIA GeForce RTX 5090 Blackwell 32GB",
    brand: "NVIDIA",
    category: "PC & GPUs",
    price: 1999,
    cpu: "GB202 Blackwell GPU Architecture (TSMC 4NP Custom)",
    ram: "32GB GDDR7 (512-bit bus, 28 Gbps, 1,792 GB/s Bandwidth)",
    storage: "PCIe 5.0 x16 Interface",
    graphics: "21,760 CUDA Cores (5th Gen Tensor Cores, 4th Gen RT Cores)",
    screen: "DisplayPort 2.1a UHBR20 (80 Gbps) & HDMI 2.1b",
    idealFor: ["4K Native 120fps Full Path Tracing", "GTA 6 Extreme Ultra", "Local 70B LLM Inference"],
    vibeKeywords: ["rtx-5090", "32gb-gddr7", "blackwell-flagship", "dlss-4-neural", "dp2.1-uhbr20"],
    ecosystem: "Windows",
    badge: "Blackwell Flagship",
    pros: ["Unmatched 32GB high-speed GDDR7 memory pool", "DisplayPort 2.1a supports 8K 165Hz and 4K 480Hz uncompressed", "5th Gen Tensor cores accelerate AI workloads at datacenter speeds"],
    cons: ["High 575W power consumption under full gaming load", "Huge 3.5-slot physical dimensions require large PC cases"],
    upgradeViability: "PCIe 5.0 Industry Standard (10+ Year Viability)"
  },
  {
    name: "NVIDIA GeForce RTX 5080 Blackwell 16GB",
    brand: "NVIDIA",
    category: "PC & GPUs",
    price: 999,
    cpu: "GB203 Blackwell GPU Architecture",
    ram: "16GB GDDR7 (256-bit bus, 30 Gbps, 960 GB/s Bandwidth)",
    storage: "PCIe 5.0 x16 Interface",
    graphics: "10,752 CUDA Cores (4th Gen RT Cores)",
    screen: "DisplayPort 2.1a UHBR20 & HDMI 2.1b",
    idealFor: ["Ultra High Refresh 1440p / 4K Gaming", "Video Render Farms", "GTA 6 High FPS"],
    vibeKeywords: ["rtx-5080", "16gb-gddr7", "dlss-4", "400w-power", "full-ray-tracing"],
    ecosystem: "Windows",
    badge: "Enthusiast Blackwell",
    pros: ["High clock speeds with GDDR7 memory speeds exceeding 30 Gbps", "Full DisplayPort 2.1a pass-through for next-gen monitors", "Excellent power-to-frame ratio"],
    cons: ["16GB VRAM is narrower than the 32GB on the 5090", "High demand at launch"],
    upgradeViability: "PCIe 5.0 Standard"
  },
  {
    name: "NVIDIA GeForce RTX 4090 24GB",
    brand: "NVIDIA",
    category: "PC & GPUs",
    price: 1599,
    cpu: "AD102 Ada Lovelace GPU",
    ram: "24GB GDDR6X (384-bit bus, 1,008 GB/s)",
    storage: "PCIe 4.0 x16",
    graphics: "16,384 CUDA Cores (3rd Gen RT Cores, 4th Gen Tensor)",
    screen: "3x DisplayPort 1.4a, 1x HDMI 2.1a",
    idealFor: ["Cyberpunk 2077 Path Tracing 4K", "Blender Rendering", "AI Model Fine-Tuning"],
    vibeKeywords: ["rtx-4090", "24gb-vram", "dlss-3.5-ray-reconstruction", "ada-lovelace"],
    ecosystem: "Windows",
    badge: "24GB VRAM Titan",
    pros: ["24GB VRAM easily handles massive 3D scenes and generative AI diffusion", "DLSS 3 Frame Generation doubles framerates in heavy titles", "Legendary raw raster performance"],
    cons: ["Requires 12VHPWR 16-pin power connector routed cleanly", "Large 3.5-slot cooler"],
    upgradeViability: "Standard PCIe x16 Slot"
  },
  {
    name: "AMD Radeon RX 7900 XTX 24GB",
    brand: "AMD",
    category: "PC & GPUs",
    price: 949,
    cpu: "Navi 31 RDNA 3 Chiplet Architecture (5nm GCD + 6nm MCD)",
    ram: "24GB GDDR6 (384-bit, 96MB Infinity Cache)",
    storage: "PCIe 4.0 x16",
    graphics: "6,144 Stream Processors (96 Compute Units, 96 Ray Accelerators)",
    screen: "DisplayPort 2.1 UHBR13.5 & HDMI 2.1",
    idealFor: ["High-FPS 4K Raster Gaming", "Linux Gaming Workstations", "Open Source ML (ROCm)"],
    vibeKeywords: ["rdna-3", "24gb-gddr6", "displayport-2.1", "no-12vhpwr-standard-pins"],
    ecosystem: "Windows",
    badge: "Radeon 24GB Value",
    pros: ["Massive 24GB VRAM under $1000", "Uses standard 2x or 3x 8-pin PCIe power cables (no 12VHPWR adapters)", "Phenomenal native Linux driver support via Mesa"],
    cons: ["Ray tracing performance trails NVIDIA Ada Lovelace", "Higher idle power consumption with multi-monitor setups"],
    upgradeViability: "Standard PCIe Slot"
  },
  {
    name: "CyberPowerPC Luxe RTX 4090 Monster PC",
    brand: "CyberPowerPC",
    category: "PC & GPUs",
    price: 3499,
    cpu: "Intel Core i9-14900KF (24 Cores, 32 Threads, 6.0GHz Max Turbo)",
    ram: "64GB DDR5-6000MHz RGB",
    storage: "4TB NVMe PCIe 4.0 SSD",
    graphics: "NVIDIA GeForce RTX 4090 24GB GDDR6X",
    screen: "Supports up to 4x 4K Displays via DisplayPort & HDMI",
    idealFor: ["Instant Turn-Key 4K Gaming", "GTA 6 Ultra Ready", "Streaming & Video Studio"],
    vibeKeywords: ["prebuilt-beast", "360mm-liquid-cooler", "1000w-gold-psu", "64gb-ram"],
    ecosystem: "Windows",
    badge: "Turn-Key Flagship Rig",
    pros: ["Ready to unbox and play games at max 4K settings immediately", "360mm AIO liquid cooler keeps 14900KF running peak boost", "Tier-1 1000W ATX 3.0 Gold power supply"],
    cons: ["Large mid-tower footprint on desk", "Premium cost compared to building from individual components"],
    upgradeViability: "Standard ATX Motherboard: Upgradeable GPU, CPU, RAM, and 4x M.2 Bays"
  },

  // ==========================================
  // 6. CONSOLES & HANDHELDS
  // ==========================================
  {
    name: "Sony PlayStation 5 Pro",
    brand: "Sony",
    category: "Consoles & Handhelds",
    price: 699,
    cpu: "AMD Zen 2 (8 Cores, 16 Threads, 3.85GHz Boost Mode)",
    ram: "16GB GDDR6 (576 GB/s) + 2GB DDR5 OS Pool",
    storage: "2TB Custom NVMe SSD (5.5 GB/s Raw Read)",
    graphics: "Custom RDNA 3 GPU (16.7 TFLOPs, 67% More Compute Units than base PS5)",
    screen: "HDMI 2.1 (4K 120Hz, 8K 60Hz, VRR Support)",
    idealFor: ["GTA 6 Official Platform", "PlayStation Exclusives (Spider-Man 2, Ghost of Yotei)", "4K 60fps Ray Tracing"],
    vibeKeywords: ["pssr-ai-upscaling", "2tb-ssd", "advanced-ray-tracing", "official-gta6-lead-rig"],
    ecosystem: "Universal",
    badge: "Official GTA 6 Lead Console",
    pros: ["PlayStation Spectral Super Resolution (PSSR) delivers 4K 60fps with ray tracing enabled", "Double the base storage capacity with a spacious 2TB SSD", "Enhanced Wi-Fi 7 networking out of the box"],
    cons: ["Disc drive and vertical stand are sold separately", "Price is higher than standard generation jump"],
    upgradeViability: "Internal M.2 NVMe Expansion Bay (Up to 8TB PCIe 4.0 SSD)"
  },
  {
    name: "Sony PlayStation 5 Slim Disc Edition",
    brand: "Sony",
    category: "Consoles & Handhelds",
    price: 499,
    cpu: "AMD Zen 2 (8 Cores, 3.5GHz)",
    ram: "16GB GDDR6",
    storage: "1TB Ultra-Fast SSD",
    graphics: "Custom AMD RDNA 2 (10.28 TFLOPs)",
    screen: "HDMI 2.1 (4K 120Hz, VRR)",
    idealFor: ["Mainstream Console Gaming", "Physical Blu-ray Disc Collectors", "4K Living Room TV"],
    vibeKeywords: ["ultra-hd-blu-ray", "dualsense-haptics", "1tb-storage", "slim-profile"],
    ecosystem: "Universal",
    badge: "Living Room Standard",
    pros: ["Ultra HD 4K Blu-ray physical disc drive included", "DualSense wireless controller features magical haptic feedback and adaptive triggers", "Massive library of critically acclaimed PlayStation hits"],
    cons: ["Lacks the PSSR AI hardware accelerator found in the PS5 Pro", "Stand for vertical placement is separate"],
    upgradeViability: "Open M.2 NVMe SSD Expansion Slot"
  },
  {
    name: "Xbox Series X (2TB Galaxy Black Special Edition)",
    brand: "Microsoft",
    category: "Consoles & Handhelds",
    price: 599,
    cpu: "Custom AMD Zen 2 (8 Cores at 3.8GHz)",
    ram: "16GB GDDR6 (320-bit bus)",
    storage: "2TB Custom NVMe SSD",
    graphics: "Custom AMD RDNA 2 (12.15 TFLOPs, 52 CUs at 1.825GHz)",
    screen: "HDMI 2.1 (4K 120Hz, Dolby Vision Gaming, VRR)",
    idealFor: ["Xbox Game Pass Ultimate", "Living Room 4K Gaming", "Backwards Compatibility Lovers"],
    vibeKeywords: ["galaxy-black-speckle", "2tb-ssd", "quick-resume", "game-pass", "dolby-vision"],
    ecosystem: "Universal",
    badge: "2TB Galaxy Edition",
    pros: ["Spacious 2TB internal storage holds 40+ AAA games", "Quick Resume allows suspending and jumping between 5 games instantaneously", "Full backwards compatibility across Xbox One, 360, and Original Xbox"],
    cons: ["Exclusives library is smaller than Sony's portfolio", "Controller still relies on AA batteries out of the box"],
    upgradeViability: "Rear Seagate/Western Digital Storage Expansion Card Slot"
  },
  {
    name: "Nintendo Switch 2 OLED",
    brand: "Nintendo",
    category: "Consoles & Handhelds",
    price: 399,
    cpu: "Custom NVIDIA Tegra T239 Processor (Ampere Architecture)",
    ram: "12GB LPDDR5X",
    storage: "256GB UFS 3.1",
    graphics: "NVIDIA Ampere GPU (Hardware DLSS 3.1 & Ray Tracing)",
    screen: "8.0\" 1080p 120Hz OLED Handheld Screen (4K 60fps Docked via DLSS)",
    idealFor: ["Zelda & Mario Enthusiasts", "Commuters & Travel Gamers", "Family Multiplayer"],
    vibeKeywords: ["dlss-docked-4k", "magnetic-joycons", "8-inch-oled", "backwards-compatible"],
    ecosystem: "Universal",
    badge: "Next-Gen Nintendo",
    pros: ["DLSS upscaling outputs crisp 4K gaming on living room TVs when docked", "Vibrant 8.0-inch 120Hz OLED screen in handheld mode", "Magnetic Joy-Con attachment mechanism eliminates rail wear"],
    cons: ["Handheld chassis is slightly heavier than original Switch", "Battery life on demanding 3D games is around 3.5 to 5 hours"],
    upgradeViability: "MicroSD Express Slot for High-Speed Game Expansion"
  },
  {
    name: "Valve Steam Deck OLED 1TB",
    brand: "Valve",
    category: "Consoles & Handhelds",
    price: 649,
    cpu: "Custom AMD Sephiroth APU (6nm Zen 2, 4 Cores, 8 Threads)",
    ram: "16GB LPDDR5-6400MHz",
    storage: "1TB NVMe PCIe 3.0 SSD (Anti-Glare Etched Glass)",
    graphics: "8 RDNA 2 CUs (1.6 TFLOPs)",
    screen: "7.4\" HDR OLED 90Hz (1000 nits Peak, 110% DCI-P3, 0.1ms response)",
    idealFor: ["PC Steam Library on the Couch", "Indie & Emulation Perfection", "Frequent Flyers"],
    vibeKeywords: ["steam-os", "hdr-oled-90hz", "etched-glass", "trackpads", "50wh-battery"],
    ecosystem: "Universal",
    badge: "Handheld PC King",
    pros: ["Breathtaking 90Hz true HDR OLED screen with deep ink blacks", "SteamOS console-like UI sleep/wake resume is flawless", "Dual capacitive trackpads make strategy and mouse games playable anywhere"],
    cons: ["Cannot run some kernel anti-cheat games (Valorant, Fortnite) without Windows", "Sub-1080p native resolution (1280x800)"],
    upgradeViability: "User-Replaceable M.2 2230 SSD + MicroSD Card Slot"
  },
  {
    name: "ASUS ROG Ally X",
    brand: "ASUS",
    category: "Consoles & Handhelds",
    price: 799,
    cpu: "AMD Ryzen Z1 Extreme (8 Cores, 16 Threads, 24MB Cache)",
    ram: "24GB LPDDR5X-7500MHz Dual-Channel",
    storage: "1TB PCIe 4.0 NVMe M.2 2280 SSD",
    graphics: "AMD Radeon 780M (12 RDNA 3 CUs)",
    screen: "7\" FHD (1920x1080) 120Hz 7ms IPS with FreeSync Premium (500 nits)",
    idealFor: ["AAA Windows Gaming Handheld", "Game Pass & Epic Games", "Portable Esports"],
    vibeKeywords: ["80wh-battery", "24gb-ram", "standard-m2-2280", "dual-usb-c-thunderbolt"],
    ecosystem: "Windows",
    badge: "80Wh Battery Beast",
    pros: ["Colossal 80Wh battery doubles gameplay time over original Ally", "24GB fast RAM allows allocating 8GB to GPU while leaving 16GB for Windows", "Uses standard full-size M.2 2280 SSDs for cheap 4TB upgrades"],
    cons: ["Windows 11 navigation with joysticks requires occasional touch taps", "Heavier at 678 grams than Switch or Deck"],
    upgradeViability: "Full-Size M.2 2280 NVMe SSD Slot (Up to 4TB) + MicroSD UHS-II"
  },
  {
    name: "Apple Vision Pro",
    brand: "Apple",
    category: "Consoles & Handhelds",
    price: 3499,
    cpu: "Apple M2 (8-core CPU, 10-core GPU) + R1 Real-Time Sensor Silicon",
    ram: "16GB Unified Memory",
    storage: "512GB High-Speed Flash",
    graphics: "10-core Apple GPU",
    screen: "Dual Custom Micro-OLED Displays (23 Million Pixels, 4K per eye, 90/96/100Hz)",
    idealFor: ["Spatial Computing", "Private 100-foot 4K Cinema", "Mac Virtual Display Extension"],
    vibeKeywords: ["spatial-computing", "micro-oled-4k", "eye-and-hand-tracking", "vision-os"],
    ecosystem: "Apple",
    badge: "Spatial Pioneer",
    pros: ["Mind-blowing 23 million pixel micro-OLED displays eliminate screen door effect", "Eye tracking and subtle finger pinch gesture control feels like telepathy", "Seamlessly projects an enormous curved 4K Mac display in mid-air"],
    cons: ["External tethered battery pack", "Substantial weight on face during sessions longer than 2 hours"],
    upgradeViability: "Zeiss Magnetic Prescription Optical Inserts"
  },

  // ==========================================
  // 7. WEARABLES (Smartwatches, Fitness Bands & Rings)
  // ==========================================
  {
    name: "Apple Watch Ultra 2 (Black Titanium)",
    brand: "Apple",
    category: "Wearables",
    price: 799,
    cpu: "Apple S9 SiP (64-bit dual-core, 4-core Neural Engine)",
    ram: "1GB Embedded",
    storage: "64GB Onboard",
    graphics: "Custom Display Engine",
    screen: "49mm Sapphire Crystal LTPO OLED (3000 nits Peak, 1 nit night mode)",
    idealFor: ["Marathon Runners", "Scuba Divers (EN13319 to 40m)", "Backcountry Navigation"],
    vibeKeywords: ["satin-black-titanium", "3000-nits", "dual-frequency-gps", "86db-siren", "double-tap-gesture"],
    ecosystem: "Apple",
    badge: "Black Titanium Ultra",
    pros: ["DLC diamond-like carbon satin black titanium finish resists scuffs", "3,000 nit sapphire screen is readable in blistering direct sunlight", "Up to 72 hours of battery in Low Power Mode"],
    cons: ["Only functions with Apple iPhone", "Large 49mm case occupies significant wrist real estate"],
    upgradeViability: "Interchangeable 49mm / 45mm Bands (Trail, Alpine, Ocean, Milanese Loop)"
  },
  {
    name: "Apple Watch Series 10 Titanium",
    brand: "Apple",
    category: "Wearables",
    price: 699,
    cpu: "Apple S10 SiP with 4-core Neural Engine",
    ram: "1GB Embedded",
    storage: "64GB Onboard",
    graphics: "Wide-Angle OLED Engine",
    screen: "46mm Wide-Angle LTPO3 OLED (2000 nits, 40% brighter off-axis)",
    idealFor: ["Health Tracking", "Sleep Apnea Detection", "Formal & Daily Wear"],
    vibeKeywords: ["thinnest-apple-watch", "wide-angle-oled", "sleep-apnea-detection", "fast-charge"],
    ecosystem: "Apple",
    badge: "Slim Wide-Angle OLED",
    pros: ["9.7mm profile is nearly 10% thinner than Series 9", "Wide-angle OLED is 40% brighter when viewed at off-axis wrist angles", "Fast charges to 80% in only 30 minutes"],
    cons: ["Daily charging still required under regular workout use", "Titanium edition carries price premium over aluminum"],
    upgradeViability: "Interchangeable Bands + Standard Apple Watch Magnetic Fast Charger"
  },
  {
    name: "Samsung Galaxy Watch Ultra",
    brand: "Samsung",
    category: "Wearables",
    price: 649,
    cpu: "Exynos W1000 (3nm 5-Core Processor)",
    ram: "2GB LPDDR5",
    storage: "32GB Storage",
    graphics: "Mali-G68",
    screen: "47mm Super AMOLED 1.5\" Sapphire Crystal (3000 nits)",
    idealFor: ["Rugged Outdoor Hiking", "Triathletes", "Android Power Users"],
    vibeKeywords: ["cushion-titanium-case", "10atm-waterproof", "quick-button", "dual-frequency-gps"],
    ecosystem: "Android",
    badge: "Rugged Android King",
    pros: ["Grade 4 titanium cushion case with 100-meter 10ATM water resistance", "3nm Exynos W1000 delivers snappy responsive app loading", "Emergency 86dB siren and multi-sport workout tracking"],
    cons: ["Exclusive proprietary band connector mechanism", "ECG and Sleep Apnea features require a Samsung phone"],
    upgradeViability: "Custom Galaxy Watch Ultra Quick-Release Straps"
  },
  {
    name: "Garmin Fenix 8 AMOLED 51mm",
    brand: "Garmin",
    category: "Wearables",
    price: 1099,
    cpu: "Garmin Multi-GNSS Custom Low-Power Architecture",
    ram: "Embedded",
    storage: "32GB TopoActive Maps Storage",
    graphics: "AMOLED Vector GPU",
    screen: "1.4\" AMOLED Sapphire Crystal (Touch + 5 Physical Buttons)",
    idealFor: ["Ultrarunners", "Mountaineers", "Expedition Survivalists"],
    vibeKeywords: ["29-day-battery", "built-in-led-flashlight", "mic-and-speaker", "scuba-dive-40m", "topo-maps"],
    ecosystem: "Universal",
    badge: "29-Day Expedition Legend",
    pros: ["Mind-boggling 29-day battery life in smartwatch mode with AMOLED screen", "Integrated multi-color LED flashlight with strobe mode", "Preloaded offline TopoActive maps with turn-by-turn routing"],
    cons: ["Large and heavy 51mm case", "Garmin Pay has fewer supported banks than Apple or Google Wallet"],
    upgradeViability: "QuickFit 26mm Standard Watch Bands"
  },
  {
    name: "Google Pixel Watch 3 45mm",
    brand: "Google",
    category: "Wearables",
    price: 399,
    cpu: "Qualcomm SW5100 + Cortex M33 Coprocessor",
    ram: "2GB SDRAM",
    storage: "32GB eMMC Flash",
    graphics: "Custom Vector",
    screen: "1.4\" Actua AMOLED 1-60Hz (2000 nits, DOME Custom 3D Corning Glass)",
    idealFor: ["Fitbit Fitness Enthusiasts", "Pixel Phone Owners", "Daily Health Tracking"],
    vibeKeywords: ["45mm-actua-screen", "loss-of-pulse-detection", "fitbit-readiness", "dome-glass"],
    ecosystem: "Android",
    badge: "Fitbit Smartwatch Flagship",
    pros: ["New 45mm size provides 40% more screen area and larger battery", "Loss of Pulse detection can automatically call emergency services", "Fitbit Daily Readiness and cardio load coaching"],
    cons: ["Fitbit Premium subscription required for long-term historical fitness trends", "Proprietary charging puck"],
    upgradeViability: "Google Proprietary Twist-Lock Straps"
  },
  {
    name: "Oura Ring Gen 3 Horizon",
    brand: "Oura",
    category: "Wearables",
    price: 349,
    cpu: "Ultra-Low Power Dual-Core Nordic BLE SoC",
    ram: "Embedded Microcontroller",
    storage: "Ring Flash Storage",
    graphics: "None",
    screen: "Zero Screen (Pure Titanium Finger Ring with Infrared Sensors)",
    idealFor: ["Screen-Free Health Tracking", "Sleep Architecture Analysis", "Illness Early Warning"],
    vibeKeywords: ["screen-free", "titanium-ring", "sleep-score", "temperature-trend", "7-day-battery"],
    ecosystem: "Universal",
    badge: "Smart Ring Benchmark",
    pros: ["Completely unobtrusive titanium ring with zero distracting screens or vibrations", "Medical-grade infrared sensors measure heart rate variability from finger arteries", "7-day battery life on a single small charging dock"],
    cons: ["Requires ongoing $5.99/mo subscription after trial period", "Easy to scratch when lifting metal barbells at gym"],
    upgradeViability: "Sizes 6 through 13 via sizing kit"
  },

  // ==========================================
  // 8. MONITORS & HIGH-REFRESH DISPLAYS
  // ==========================================
  {
    name: "LG UltraGear 32GS95UE 4K OLED Gaming Monitor",
    brand: "LG",
    category: "Monitors",
    price: 1399,
    cpu: "LG Dual-Hz Hardware Engine",
    ram: "Embedded Video Processing",
    storage: "None",
    graphics: "DisplayPort 1.4 DSC & 2x HDMI 2.1 Pass-through",
    screen: "31.5\" 4K UHD (3840x2160) 240Hz / FHD (1920x1080) 480Hz WOLED (0.03ms, DisplayHDR True Black 400)",
    idealFor: ["Competitive Counter-Strike & Valorant", "Cinematic Single-Player 4K", "HDR Movie Watching"],
    vibeKeywords: ["dual-mode-4k-480hz", "0.03ms-oled", "pixel-sound", "anti-glare-matte"],
    ecosystem: "Universal",
    badge: "Dual-Mode 4K 240Hz / 480Hz",
    pros: ["Hardware button instantly switches between 4K 240Hz and FHD 480Hz", "Blistering 0.03ms response time eliminates motion blur completely", "Pixel Sound technology turns panel surface into stereo audio output"],
    cons: ["Premium price point", "Uses DisplayPort 1.4 with DSC rather than native DP 2.1"],
    upgradeViability: "VESA 100x100mm Mount + Firmware Updateable over USB"
  },
  {
    name: "Samsung Odyssey OLED G9 (49\" 240Hz)",
    brand: "Samsung",
    category: "Monitors",
    price: 1599,
    cpu: "Neo Quantum Processor Pro",
    ram: "Internal Video Processing",
    storage: "Tizen Smart TV Hub Flash",
    graphics: "DisplayPort 1.4, HDMI 2.1, Micro HDMI 2.1",
    screen: "49\" Dual QHD (5120x1440) 32:9 Curved QD-OLED (240Hz, 0.03ms, DisplayHDR True Black 400)",
    idealFor: ["Flight Simulators & Racing Wheels", "Multi-Window Financial Trading", "Ultrawide Immersive Gaming"],
    vibeKeywords: ["32-9-super-ultrawide", "qd-oled", "240hz-0.03ms", "1800r-curve", "metal-slim"],
    ecosystem: "Universal",
    badge: "49\" Super Ultrawide",
    pros: ["Equivalent to two seamless 27-inch 1440p displays without center bezel", "QD-OLED produces staggering color volume and infinite contrast", "Ultra-thin 4.5mm metal chassis with CoreSync RGB backlighting"],
    cons: ["Requires a deep desk to accommodate wide stand legs", "Some older games require FOV mods to support 32:9 ratio"],
    upgradeViability: "VESA 100x100mm Wall/Arm Mount Compatible"
  },
  {
    name: "ASUS ROG Swift PG32UCDM 4K QD-OLED",
    brand: "ASUS",
    category: "Monitors",
    price: 1299,
    cpu: "ROG OLED Anti-Flicker & Pixel Cleaning Engine",
    ram: "Embedded Video Engine",
    storage: "None",
    graphics: "DisplayPort 1.4, 2x HDMI 2.1, USB-C 90W Power Delivery",
    screen: "31.5\" 4K UHD (3840x2160) 240Hz 3rd Gen QD-OLED (0.03ms, 99% DCI-P3, Dolby Vision)",
    idealFor: ["High-End PC Battlestations", "Console & PC Hybrid Desks", "Dolby Vision HDR Mastering"],
    vibeKeywords: ["qd-oled-gen-3", "graphene-custom-heatsink", "dolby-vision", "90w-usb-c-kvm"],
    ecosystem: "Universal",
    badge: "3rd Gen QD-OLED Flagship",
    pros: ["3rd Gen QD-OLED sub-pixel structure produces pin-sharp text clarity", "Custom heatsink with graphene film operates fanless and cool", "Integrated KVM switch and 90W USB-C charges laptops while gaming"],
    cons: ["High price tier", "Glossy screen reflects lights directly opposite monitor"],
    upgradeViability: "Standard 100x100 VESA Mount + USB Firmware Updates"
  },
  {
    name: "Dell Alienware AW3225QF 4K QD-OLED Curved",
    brand: "Dell",
    category: "Monitors",
    price: 1199,
    cpu: "Alienware Thermal Management & Pixel Shift Engine",
    ram: "Embedded",
    storage: "None",
    graphics: "DisplayPort 1.4, 2x HDMI 2.1 FRL (eARC support)",
    screen: "31.6\" 4K UHD 240Hz 1700R Curved QD-OLED (0.03ms, Dolby Vision HDR, 1000 nits Peak)",
    idealFor: ["Curved 4K Gaming", "PS5 & PC Switching", "High Contrast Cinema"],
    vibeKeywords: ["1700r-curved-4k", "dolby-vision-earc", "3-year-burn-in-warranty", "alienfx-rgb"],
    ecosystem: "Universal",
    badge: "Curved 4K 240Hz King",
    pros: ["Subtle 1700R curve reduces peripheral eye strain across a 32-inch 4K panel", "Full 3-year advanced exchange warranty covering OLED burn-in", "eARC port allows connecting Dolby Atmos soundbars directly"],
    cons: ["Curved screen is polarizing for architects doing strict straight-line CAD", "No USB-C display input"],
    upgradeViability: "VESA 100mm Compatible + AlienFX Lighting Integration"
  },
  {
    name: "Apple Studio Display 27\" 5K",
    brand: "Apple",
    category: "Monitors",
    price: 1599,
    cpu: "Apple A13 Bionic Processor (Audio & Camera DSP)",
    ram: "Embedded",
    storage: "Firmware Flash",
    graphics: "Thunderbolt 3 (96W Host Charging) + 3x USB-C (10Gbps)",
    screen: "27\" 5K Retina Display (5120x2880, 600 nits, P3 Wide Color, True Tone)",
    idealFor: ["MacBook Dual Setup", "Design & Typography", "Video Editing Studios"],
    vibeKeywords: ["5k-retina", "a13-bionic", "6-speaker-spatial-audio", "center-stage-12mp", "96w-thunderbolt"],
    ecosystem: "Apple",
    badge: "5K Retina Studio",
    pros: ["Flawless 218 PPI pixel density gives razor-sharp macOS text rendering", "Built-in 6-speaker sound system with Spatial Audio beats most desktop speakers", "12MP Center Stage camera and studio-quality 3-mic array"],
    cons: ["Standard 60Hz refresh rate (no 120Hz ProMotion)", "Height-adjustable stand is an expensive factory option"],
    upgradeViability: "Thunderbolt 3 Daisy Chain + Factory VESA mount option"
  }
,

  // ==========================================
  // EXTENDED MARKET WAVE 2 (EXPANDED CATALOG)
  // ==========================================
{
  "name": "Lenovo LOQ 15 (2024)",
  "brand": "Lenovo",
  "category": "Laptops",
  "price": 899,
  "cpu": "AMD Ryzen 7 7435HS (8 Cores, 16 Threads)",
  "ram": "16GB DDR5-4800MHz (2x SO-DIMM)",
  "storage": "512GB PCIe 4.0 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB GDDR6 (105W)",
  "screen": "15.6\" FHD (1920x1080) 144Hz 100% sRGB G-Sync",
  "idealFor": [
    "Budget 1080p Gaming",
    "Engineering Students",
    "AutoCAD & Coding"
  ],
  "vibeKeywords": [
    "budget-beast",
    "100-srgb",
    "dual-fan-cooling",
    "mylar-touchpad"
  ],
  "ecosystem": "Windows",
  "badge": "Budget 1080p Champ",
  "pros": [
    "Full 100% sRGB color coverage at under $900",
    "Dual user-upgradeable SO-DIMM and M.2 bays",
    "Great thermals for budget tier"
  ],
  "cons": [
    "Chassis is reinforced plastic",
    "Battery is 60Wh"
  ],
  "upgradeViability": "2x SO-DIMM Slots (up to 32GB) + 2x M.2 PCIe 4.0 Slots"
},
{
  "name": "ASUS TUF Gaming A15",
  "brand": "ASUS",
  "category": "Laptops",
  "price": 999,
  "cpu": "AMD Ryzen 7 7735HS (8 Cores, 16 Threads)",
  "ram": "16GB DDR5 4800MHz",
  "storage": "512GB PCIe NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB (140W Max TGP)",
  "screen": "15.6\" FHD 144Hz IPS Anti-Glare (100% sRGB)",
  "idealFor": [
    "High Durability Gaming",
    "Mechanical Engineering",
    "College Hackathons"
  ],
  "vibeKeywords": [
    "mil-std-810h",
    "90wh-battery",
    "140w-rtx4060",
    "tuf-durability"
  ],
  "ecosystem": "Windows",
  "badge": "90Wh Battery Value",
  "pros": [
    "Huge 90Wh battery delivers 8+ hours off charger",
    "MIL-STD-810H military-grade drop and vibration resistance",
    "Full 140W max graphics power limit"
  ],
  "cons": [
    "Industrial textured gamer lid",
    "Keyboard backlight is single-zone RGB"
  ],
  "upgradeViability": "Dual SO-DIMM + Dual M.2 PCIe 4.0 Bays"
},
{
  "name": "Acer Predator Helios 16",
  "brand": "Acer",
  "category": "Laptops",
  "price": 1699,
  "cpu": "Intel Core i7-14700HX (20 Cores, 28 Threads)",
  "ram": "16GB DDR5 5600MHz",
  "storage": "1TB PCIe Gen4 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4070 8GB GDDR6 (140W TGP)",
  "screen": "16\" WQXGA (2560x1600) 240Hz 500 nits 100% DCI-P3",
  "idealFor": [
    "Competitive AAA Gaming",
    "SolidWorks 3D",
    "High Refresh Esports"
  ],
  "vibeKeywords": [
    "liquid-metal",
    "aero-blade-3d",
    "per-key-rgb",
    "predator-sense"
  ],
  "ecosystem": "Windows",
  "badge": "240Hz DCI-P3 Gamer",
  "pros": [
    "Liquid metal on CPU with custom 5th Gen AeroBlade 3D fans",
    "Vibrant 240Hz 500-nit screen with 100% DCI-P3 coverage",
    "Per-key Mini-LED RGB keyboard"
  ],
  "cons": [
    "Aggressive fan acoustics on Turbo mode",
    "Weighs 2.6kg"
  ],
  "upgradeViability": "2x SO-DIMM + 2x M.2 Slots (RAID 0 support)"
},
{
  "name": "Acer Nitro 16",
  "brand": "Acer",
  "category": "Laptops",
  "price": 1149,
  "cpu": "AMD Ryzen 7 7840HS (8 Cores, Ryzen AI)",
  "ram": "16GB DDR5 5600MHz",
  "storage": "1TB PCIe Gen4 SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB (140W)",
  "screen": "16\" WUXGA (1920x1200) 165Hz 16:10 (100% sRGB)",
  "idealFor": [
    "College Students",
    "Mid-Range Gaming",
    "Casual Video Editing"
  ],
  "vibeKeywords": [
    "liquid-metal-cooling",
    "16-10-aspect",
    "nitro-sense",
    "dual-fans"
  ],
  "ecosystem": "Windows",
  "badge": "16:10 Budget Gamer",
  "pros": [
    "Modern 16:10 aspect ratio provides more vertical workspace",
    "Includes liquid metal thermal paste at a mid-range price",
    "Quiet fans during web browsing"
  ],
  "cons": [
    "Plastic display bezel",
    "Heavy power adapter"
  ],
  "upgradeViability": "Dual SO-DIMM Slots + Dual M.2 SSD Bays"
},
{
  "name": "Dell G15 5530 Gaming Laptop",
  "brand": "Dell",
  "category": "Laptops",
  "price": 1049,
  "cpu": "Intel Core i7-13650HX (14 Cores)",
  "ram": "16GB DDR5 4800MHz",
  "storage": "1TB M.2 PCIe NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB GDDR6 (140W)",
  "screen": "15.6\" FHD 165Hz 100% sRGB Display",
  "idealFor": [
    "Dorm Room Battlestations",
    "Engineering CAD",
    "1080p Esports"
  ],
  "vibeKeywords": [
    "alienware-inspired-cooling",
    "retro-vapor-chassis",
    "g-key-game-shift"
  ],
  "ecosystem": "Windows",
  "badge": "Retro Stealth Rig",
  "pros": [
    "Cooling layout inspired by Alienware thermal architecture",
    "Game Shift key instantly cranks fans to 100%",
    "Reliable build with textured retro color blocks"
  ],
  "cons": [
    "Heavy 2.8kg carry weight",
    "Subdued speaker loudness"
  ],
  "upgradeViability": "Dual SO-DIMM Slots + 2x M.2 SSD Slots"
},
{
  "name": "ASUS Zenbook 14 OLED (2024)",
  "brand": "ASUS",
  "category": "Laptops",
  "price": 1099,
  "cpu": "Intel Core Ultra 7 155H (16 Cores, Intel AI Boost NPU)",
  "ram": "16GB LPDDR5X",
  "storage": "1TB PCIe 4.0 NVMe SSD",
  "graphics": "Intel Arc Graphics (8 Xe Cores)",
  "screen": "14\" 3K (2880x1800) 120Hz 0.2ms Lumina OLED (500 nits, 100% DCI-P3)",
  "idealFor": [
    "Media Consumers",
    "Coding in Cafes",
    "Creative Design"
  ],
  "vibeKeywords": [
    "lumina-oled",
    "75wh-battery",
    "1.2kg-featherlight",
    "numberpad-touchpad"
  ],
  "ecosystem": "Windows",
  "badge": "3K OLED Ultrabook",
  "pros": [
    "Jaw-dropping 3K 120Hz OLED screen under $1100",
    "75Wh battery yields 14+ hours of office productivity",
    "Sleek 1.2kg all-metal anodized chassis"
  ],
  "cons": [
    "Soldered RAM",
    "Glossy screen has reflections in direct sunlight"
  ],
  "upgradeViability": "1x M.2 2280 NVMe SSD Slot"
},
{
  "name": "HP Omen 16 (2024)",
  "brand": "HP",
  "category": "Laptops",
  "price": 1499,
  "cpu": "Intel Core i7-14700HX (20 Cores)",
  "ram": "16GB DDR5 5600MHz",
  "storage": "1TB PCIe Gen4 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4070 8GB GDDR6 (140W)",
  "screen": "16.1\" QHD (2560x1440) 240Hz 3ms IPS (100% sRGB, 300 nits)",
  "idealFor": [
    "Stealth Office Gamers",
    "1440p Gaming",
    "Civil & Architecture CAD"
  ],
  "vibeKeywords": [
    "omen-tempest-cooling",
    "clean-black-aesthetic",
    "optical-mechanical-options"
  ],
  "ecosystem": "Windows",
  "badge": "Stealth 240Hz Omen",
  "pros": [
    "Clean non-gamer minimalist black exterior suitable for meetings",
    "High refresh 240Hz 1440p gaming panel",
    "Omen Tempest cooling with IR thermopile sensors"
  ],
  "cons": [
    "Slight keyboard deck flex under heavy typing",
    "300 nits brightness is best indoors"
  ],
  "upgradeViability": "Dual SO-DIMM + Dual M.2 PCIe 4.0 Slots"
},
{
  "name": "Samsung Galaxy Book 4 Ultra",
  "brand": "Samsung",
  "category": "Laptops",
  "price": 2399,
  "cpu": "Intel Core Ultra 9 185H (16 Cores)",
  "ram": "32GB LPDDR5X",
  "storage": "1TB PCIe 4.0 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4070 8GB GDDR6 (80W)",
  "screen": "16\" Dynamic AMOLED 2X 3K (2880x1800) 120Hz Touch Anti-Reflective",
  "idealFor": [
    "Samsung Ecosystem Users",
    "Creative Execs",
    "Touchscreen CAD"
  ],
  "vibeKeywords": [
    "anti-reflective-amoled",
    "samsung-multi-control",
    "slim-16mm",
    "akg-quad-speakers"
  ],
  "ecosystem": "Android/Windows",
  "badge": "3K Touch AMOLED Ultra",
  "pros": [
    "Anti-reflective touch AMOLED panel is the best screen on any Windows laptop",
    "Seamless integration with Galaxy phones and tablets as second screens",
    "Ultra-thin 16.5mm profile with AKG tuned quad audio"
  ],
  "cons": [
    "GPU wattage is capped at 80W to keep chassis slim",
    "Soldered RAM"
  ],
  "upgradeViability": "Dual M.2 PCIe NVMe SSD Slots (1 Open for expansion)"
},
{
  "name": "Alienware x16 R2",
  "brand": "Dell",
  "category": "Laptops",
  "price": 2599,
  "cpu": "Intel Core Ultra 9 185H (16 Cores)",
  "ram": "32GB LPDDR5X 7467MHz",
  "storage": "1TB PCIe 4.0 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4080 12GB GDDR6 (175W)",
  "screen": "16\" QHD+ 240Hz 3ms ComfortView Plus (100% DCI-P3)",
  "idealFor": [
    "Luxury Gaming",
    "Premium Battlestations",
    "High-FPS Streaming"
  ],
  "vibeKeywords": [
    "18.5mm-ultra-thin",
    "cryo-tech-vapor",
    "lunar-silver-micro-rgb",
    "cherry-mx-low-profile"
  ],
  "ecosystem": "Windows",
  "badge": "18.5mm Luxury Ultra",
  "pros": [
    "Incredible engineering packing full 175W RTX 4080 into an 18.5mm thin chassis",
    "Stunning anodized Lunar Silver magnesium finish with rear stadium lighting",
    "CherryMX ultra-low profile mechanical keyboard"
  ],
  "cons": [
    "Premium pricing",
    "RAM is soldered on the x-series to keep it razor-thin"
  ],
  "upgradeViability": "Dual M.2 PCIe NVMe SSD Bays"
},
{
  "name": "MSI Katana 15 (2024)",
  "brand": "MSI",
  "category": "Laptops",
  "price": 999,
  "cpu": "Intel Core i7-13620H (10 Cores)",
  "ram": "16GB DDR5 5200MHz",
  "storage": "1TB PCIe Gen4 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB GDDR6 (105W)",
  "screen": "15.6\" FHD 144Hz IPS-Level Display",
  "idealFor": [
    "Budget Conscious Gamers",
    "Computer Science Undergrads",
    "1080p High Settings"
  ],
  "vibeKeywords": [
    "cooler-boost-5",
    "4-zone-rgb-wasd",
    "katana-blade-sharp",
    "budget-value"
  ],
  "ecosystem": "Windows",
  "badge": "1080p Katana Value",
  "pros": [
    "1TB SSD included standard under $1000",
    "Cooler Boost 5 with shared CPU/GPU heatpipes",
    "Tactile 1.7mm key travel"
  ],
  "cons": [
    "Display color accuracy is 62% sRGB (strictly for gaming, not photo work)",
    "53Wh battery requires AC adapter for gaming"
  ],
  "upgradeViability": "2x SO-DIMM Slots + 2x M.2 SSD Bays"
},
{
  "name": "Samsung Galaxy S24",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 799,
  "cpu": "Snapdragon 8 Gen 3 for Galaxy (or Exynos 2400)",
  "ram": "8GB LPDDR5X",
  "storage": "256GB UFS 4.0",
  "graphics": "Adreno 750 (or Xclipse 940)",
  "screen": "6.2\" Dynamic AMOLED 2X 1-120Hz (2600 nits Peak)",
  "idealFor": [
    "One-Handed Phone Lovers",
    "Everyday Android Flagship",
    "Galaxy AI"
  ],
  "vibeKeywords": [
    "compact-flagship",
    "167-grams",
    "armor-aluminum",
    "7-years-updates"
  ],
  "ecosystem": "Android",
  "badge": "Compact Android King",
  "pros": [
    "Incredibly lightweight 167g pocketable form factor",
    "Bright 2,600 nit flat AMOLED with ultra-slim symmetrical borders",
    "Full 7 years of Android OS and security upgrades"
  ],
  "cons": [
    "Lacks the titanium frame and anti-reflective glass of the Ultra",
    "25W maximum charging speed"
  ],
  "upgradeViability": "7 Years Android OS Support"
},
{
  "name": "Samsung Galaxy A55 5G",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 449,
  "cpu": "Exynos 1480 (4nm, AMD RDNA-based Xclipse 530 GPU)",
  "ram": "8GB RAM",
  "storage": "128GB (MicroSD Expandable up to 1TB)",
  "graphics": "Xclipse 530 GPU",
  "screen": "6.6\" Super AMOLED 120Hz (1000 nits HBM, Gorilla Glass Victus+)",
  "idealFor": [
    "Budget Value Buyers",
    "Students",
    "Reliable 2-Day Phone"
  ],
  "vibeKeywords": [
    "metal-frame",
    "5000mah",
    "microsd-slot",
    "ip67-waterproof",
    "knox-vault"
  ],
  "ecosystem": "Android",
  "badge": "Best Mid-Range Value",
  "pros": [
    "Premium metal frame and glass back feels like an S24",
    "MicroSD expansion card slot allows cheap extra storage",
    "IP67 dust and water resistance"
  ],
  "cons": [
    "Slightly thicker bezels around screen",
    "No wireless charging capability"
  ],
  "upgradeViability": "MicroSD Expansion + 4 Years OS Upgrades"
},
{
  "name": "Samsung Galaxy Z Flip 6",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 999,
  "cpu": "Snapdragon 8 Gen 3 for Galaxy",
  "ram": "12GB LPDDR5X",
  "storage": "256GB UFS 4.0",
  "graphics": "Adreno 750",
  "screen": "6.7\" Dynamic AMOLED 2X 120Hz Foldable + 3.4\" Super AMOLED FlexWindow",
  "idealFor": [
    "Pocket Clamshell Fans",
    "Vloggers (FlexCam Hands-Free)",
    "Fashion Conscious Tech"
  ],
  "vibeKeywords": [
    "vapor-chamber-flip",
    "flex-cam",
    "12gb-ram",
    "compact-pocket-square"
  ],
  "ecosystem": "Android",
  "badge": "Clamshell Pioneer",
  "pros": [
    "First Z Flip with an integrated vapor chamber cooling system",
    "Upgraded 50MP main camera takes flagship tier daylight shots",
    "Folds into a tiny square that fits in any shallow pocket"
  ],
  "cons": [
    "Outer cover screen remains 60Hz",
    "Inner screen crease is still visible under side lighting"
  ],
  "upgradeViability": "7 Years Android OS Upgrades"
},
{
  "name": "Google Pixel 8a",
  "brand": "Google",
  "category": "Smartphones",
  "price": 499,
  "cpu": "Google Tensor G3 (Titan M2)",
  "ram": "8GB LPDDR5X",
  "storage": "128GB UFS 3.1",
  "graphics": "Mali-G715",
  "screen": "6.1\" Actua OLED 120Hz (2000 nits Peak)",
  "idealFor": [
    "Best Camera Under $500",
    "Pixel AI Features",
    "Clean Stock Android"
  ],
  "vibeKeywords": [
    "best-budget-camera",
    "matte-composite",
    "7-years-software",
    "best-take"
  ],
  "ecosystem": "Android",
  "badge": "Sub-$500 Camera King",
  "pros": [
    "Flagship camera computational processing under $500",
    "Smooth 120Hz Actua display upgrade",
    "Guaranteed 7 years of full OS feature drops and security updates"
  ],
  "cons": [
    "Thicker bezels than Pixel 8 or 9",
    "Charges at 18W"
  ],
  "upgradeViability": "7 Years Full OS & Security Drops"
},
{
  "name": "OnePlus 12R",
  "brand": "OnePlus",
  "category": "Smartphones",
  "price": 499,
  "cpu": "Qualcomm Snapdragon 8 Gen 2",
  "ram": "16GB LPDDR5X",
  "storage": "256GB UFS 3.1",
  "graphics": "Adreno 740",
  "screen": "6.78\" 1.5K Oriental AMOLED 1-120Hz LTPO4 (4500 nits Peak)",
  "idealFor": [
    "Mobile Gamers on a Budget",
    "Marathon Screen Time",
    "Sub-$500 Value"
  ],
  "vibeKeywords": [
    "5500mah-largest-oneplus",
    "100w-supervooc",
    "4500-nits-ltpo4",
    "dual-vapor-chamber"
  ],
  "ecosystem": "Android",
  "badge": "Sub-$500 Flagship Killer",
  "pros": [
    "Massive 5,500mAh battery delivers top-ranking screen-on time",
    "Blazing fast 80W/100W charging fills battery in 26 minutes",
    "Snapdragon 8 Gen 2 delivers flagship 120fps gaming for $500"
  ],
  "cons": [
    "No wireless charging",
    "Secondary macro and ultra-wide cameras are basic"
  ],
  "upgradeViability": "4 Years OS Upgrades + 5 Years Security"
},
{
  "name": "Nothing Phone (2)",
  "brand": "Nothing",
  "category": "Smartphones",
  "price": 599,
  "cpu": "Qualcomm Snapdragon 8+ Gen 1",
  "ram": "12GB RAM",
  "storage": "256GB",
  "graphics": "Adreno 730",
  "screen": "6.7\" LTPO OLED 1-120Hz (1600 nits, Symmetrical Bezels)",
  "idealFor": [
    "Design Lovers",
    "Minimalist Phone Users",
    "Glyph Interface Enthusiasts"
  ],
  "vibeKeywords": [
    "glyph-interface",
    "transparent-glass-back",
    "nothing-os-monochrome",
    "symmetrical-bezels"
  ],
  "ecosystem": "Android",
  "badge": "Glyph Aesthetic Icon",
  "pros": [
    "Unique transparent back with 33 addressable Glyph LED zones",
    "Nothing OS monochrome interface reduces digital smartphone addiction",
    "Silky smooth 1-120Hz LTPO OLED display"
  ],
  "cons": [
    "Camera processing is good but behind Pixel in low light",
    "IP54 splash rating"
  ],
  "upgradeViability": "3 Years Major Android OS Upgrades"
},
{
  "name": "Vivo X100 Pro",
  "brand": "Vivo",
  "category": "Smartphones",
  "price": 999,
  "cpu": "MediaTek Dimensity 9300 (All-Big-Core Flagship)",
  "ram": "16GB LPDDR5T",
  "storage": "512GB UFS 4.0",
  "graphics": "Immortalis-G720 + Vivo V3 Imaging Chip",
  "screen": "6.78\" LTPO AMOLED 120Hz (3000 nits, 2160Hz PWM Dimming)",
  "idealFor": [
    "Concert Photographers",
    "Zeiss APO Telephoto Portraits",
    "Sunsets & Night Skies"
  ],
  "vibeKeywords": [
    "zeiss-apo-floating-telephoto",
    "1-inch-sony-imx989",
    "100w-flashcharge",
    "vivo-v3-chip"
  ],
  "ecosystem": "Android",
  "badge": "Zeiss Telephoto Legend",
  "pros": [
    "Zeiss APO floating telephoto lens produces unmatched portrait bokeh",
    "Custom Vivo V3 imaging chip handles 4K cinematic portrait video",
    "Dimensity 9300 delivers immense CPU multi-threaded power"
  ],
  "cons": [
    "Funtouch OS / OriginOS has occasional bloatware",
    "Circular camera bump is substantial"
  ],
  "upgradeViability": "4 Years OS Updates"
},
{
  "name": "iPad 10th Gen",
  "brand": "Apple",
  "category": "Tablets",
  "price": 349,
  "cpu": "Apple A14 Bionic (6-core CPU, 4-core GPU)",
  "ram": "4GB Unified",
  "storage": "64GB Flash",
  "graphics": "4-core GPU",
  "screen": "10.9\" Liquid Retina IPS (500 nits, True Tone)",
  "idealFor": [
    "School Work",
    "Netflix & YouTube",
    "Zoom Family Calls"
  ],
  "vibeKeywords": [
    "usb-c-ipad",
    "landscape-camera",
    "all-screen-design",
    "budget-family-tablet"
  ],
  "ecosystem": "Apple",
  "badge": "Entry Apple Tablet",
  "pros": [
    "Modern all-screen design with USB-C charging under $350",
    "Landscape centered 12MP ultra-wide FaceTime camera",
    "Compatible with Apple Pencil (USB-C)"
  ],
  "cons": [
    "Non-laminated display glass",
    "Base storage is 64GB"
  ],
  "upgradeViability": "5+ Years iPadOS Support"
},
{
  "name": "Samsung Galaxy Tab S9 FE",
  "brand": "Samsung",
  "category": "Tablets",
  "price": 449,
  "cpu": "Exynos 1380 (5nm Octa-Core)",
  "ram": "6GB RAM",
  "storage": "128GB (MicroSD Expandable up to 1TB)",
  "graphics": "Mali-G68 MP5",
  "screen": "10.9\" 90Hz WQXGA Display (IP68 Water Resistant)",
  "idealFor": [
    "Outdoor Field Notes",
    "Poolside Reading",
    "College Note-Taking"
  ],
  "vibeKeywords": [
    "ip68-waterproof",
    "s-pen-included-in-box",
    "90hz-smooth",
    "microsd-slot"
  ],
  "ecosystem": "Android",
  "badge": "Waterproof Student Tablet",
  "pros": [
    "Rare IP68 water and dust resistant tablet (survives rain and pool splashes)",
    "S-Pen stylus is bundled in the retail box at zero extra cost",
    "MicroSD card slot expands storage up to 1TB"
  ],
  "cons": [
    "LCD screen instead of AMOLED",
    "Processor is tuned for productivity rather than heavy 3D emulation"
  ],
  "upgradeViability": "MicroSD Expansion + 4 Years Android OS Support"
},
{
  "name": "OnePlus Pad 2",
  "brand": "OnePlus",
  "category": "Tablets",
  "price": 549,
  "cpu": "Qualcomm Snapdragon 8 Gen 3 (3.3GHz Flagship)",
  "ram": "12GB LPDDR5X",
  "storage": "256GB UFS 3.1",
  "graphics": "Adreno 750",
  "screen": "12.1\" 3K (3000x2120) 144Hz 7:5 ReadFit Display (900 nits, Dolby Vision)",
  "idealFor": [
    "Heavy Productivity",
    "Reading PDFs & Articles",
    "Split Screen Gaming"
  ],
  "vibeKeywords": [
    "snapdragon-8-gen-3",
    "7-5-book-ratio",
    "144hz-3k",
    "67w-fast-charge",
    "6-speakers"
  ],
  "ecosystem": "Android",
  "badge": "Flagship 3K Screen",
  "pros": [
    "Snapdragon 8 Gen 3 flagship silicon at a mid-range $549 price",
    "Unique 7:5 aspect ratio resembles a printed sheet of paper",
    "6-speaker spatial audio system creates wide acoustic separation"
  ],
  "cons": [
    "LCD panel rather than OLED",
    "No fingerprint biometric sensor (facial unlock only)"
  ],
  "upgradeViability": "4 Years Android OS Upgrades"
},
{
  "name": "Sony WH-1000XM4",
  "brand": "Sony",
  "category": "Audio",
  "price": 279,
  "cpu": "HD Noise Cancelling Processor QN1",
  "ram": "Embedded",
  "storage": "Firmware Core",
  "graphics": "None",
  "screen": "40mm Liquid Crystal Polymer Drivers (LDAC, DSEE Extreme)",
  "idealFor": [
    "Foldable Travel Lovers",
    "Budget Hi-Res ANC",
    "Long Commutes"
  ],
  "vibeKeywords": [
    "fold-inward-earcups",
    "30-hr-battery",
    "multipoint-bluetooth",
    "tested-classic"
  ],
  "ecosystem": "Universal",
  "badge": "Foldable ANC Legend",
  "pros": [
    "Earcups fold inwards into a remarkably compact travel case",
    "Punchy, dynamic bass response with LDAC Bluetooth streaming",
    "Great value as a discounted classic champion"
  ],
  "cons": [
    "Microphone in windy outdoor conditions picks up background noise",
    "Micro-USB design predecessor"
  ],
  "upgradeViability": "Replaceable Ear Pads & Headband"
},
{
  "name": "Apple AirPods 4 with Active Noise Cancellation",
  "brand": "Apple",
  "category": "Audio",
  "price": 179,
  "cpu": "Apple H2 Headphone Processor",
  "ram": "Computational Audio Core",
  "storage": "Firmware",
  "graphics": "None",
  "screen": "Open-Ear Acoustic Architecture with Active Noise Cancellation",
  "idealFor": [
    "People Who Dislike In-Ear Silicone Tips",
    "Everyday Office Calls",
    "Quick Pocket Carry"
  ],
  "vibeKeywords": [
    "open-ear-anc",
    "h2-chip",
    "wireless-charging-case",
    "transparency-nature"
  ],
  "ecosystem": "Apple",
  "badge": "Open-Ear ANC Pioneer",
  "pros": [
    "First open-ear design that successfully incorporates active noise cancellation",
    "Zero ear canal pressure or silicone tip fatigue",
    "Tiny wireless charging case with built-in Find My speaker"
  ],
  "cons": [
    "ANC effectiveness depends on individual ear shape seal",
    "Battery life is 4 hours with ANC on"
  ],
  "upgradeViability": "Factory Sealed Earbuds"
},
{
  "name": "Audio-Technica ATH-M50xBT2",
  "brand": "Audio-Technica",
  "category": "Audio",
  "price": 199,
  "cpu": "AKM AK4331 Advanced DAC & Amp",
  "ram": "None",
  "storage": "None",
  "graphics": "None",
  "screen": "45mm Large-Aperture Drivers (Rare Earth Magnets)",
  "idealFor": [
    "Music Producers",
    "Studio Monitoring",
    "Honest Neutral Sound"
  ],
  "vibeKeywords": [
    "studio-standard",
    "50-hr-battery",
    "wired-or-wireless",
    "low-latency-mode"
  ],
  "ecosystem": "Universal",
  "badge": "Studio Reference Wireless",
  "pros": [
    "Legendary flat studio sound signature prized by audio engineers worldwide",
    "50 hours of battery life on a single charge",
    "Can be switched to zero-latency wired mode with included 3.5mm cable"
  ],
  "cons": [
    "No active noise cancellation (passive isolation only)",
    "Earcups can feel warm during summer use"
  ],
  "upgradeViability": "Swappable 3.5mm Locking Cable + Standard 45mm Ear Pads"
},
{
  "name": "Marshall Major V Wireless",
  "brand": "Marshall",
  "category": "Audio",
  "price": 149,
  "cpu": "Marshall Custom Signature DSP",
  "ram": "Embedded",
  "storage": "Firmware",
  "graphics": "None",
  "screen": "40mm Dynamic Drivers (Marshall Signature Sound)",
  "idealFor": [
    "Rock & Indie Music Fans",
    "Extreme Battery Travel",
    "Street Style"
  ],
  "vibeKeywords": [
    "100-plus-hours-battery",
    "wireless-charging",
    "brass-control-knob",
    "foldable-icon"
  ],
  "ecosystem": "Universal",
  "badge": "100+ Hour Battery Monster",
  "pros": [
    "Astonishing 100+ hours of wireless playtime on a single charge",
    "Earcups fold into a compact fist-sized bundle",
    "Supports Qi wireless charging on any charging pad"
  ],
  "cons": [
    "On-ear clamp design rests directly on earlobes",
    "No active noise cancellation"
  ],
  "upgradeViability": "Replaceable On-Ear Cushions"
},
{
  "name": "NVIDIA GeForce RTX 4080 Super 16GB",
  "brand": "NVIDIA",
  "category": "PC & GPUs",
  "price": 999,
  "cpu": "AD103 Ada Lovelace Architecture",
  "ram": "16GB GDDR6X (256-bit bus, 736 GB/s)",
  "storage": "PCIe 4.0 x16",
  "graphics": "10,240 CUDA Cores (3rd Gen RT Cores, 4th Gen Tensor)",
  "screen": "DisplayPort 1.4a & HDMI 2.1a",
  "idealFor": [
    "4K High Refresh Gaming",
    "Ray Traced Cyberpunk",
    "Local Stable Diffusion"
  ],
  "vibeKeywords": [
    "rtx-4080-super",
    "16gb-gddr6x",
    "dlss-3-frame-gen",
    "320w-tdp"
  ],
  "ecosystem": "Windows",
  "badge": "4K Super Flagship",
  "pros": [
    "Runs any modern AAA title at 4K max settings with DLSS 3",
    "Efficient 320W power envelope runs cool on triple-fan coolers",
    "Strong AV1 dual hardware video encoders"
  ],
  "cons": [
    "Requires 12VHPWR cable",
    "Large physical 3-slot graphics card footprint"
  ],
  "upgradeViability": "PCIe 4.0 / 5.0 Standard Motherboards"
},
{
  "name": "NVIDIA GeForce RTX 4070 Super 12GB",
  "brand": "NVIDIA",
  "category": "PC & GPUs",
  "price": 599,
  "cpu": "AD104 Ada Lovelace",
  "ram": "12GB GDDR6X (192-bit bus, 504 GB/s)",
  "storage": "PCIe 4.0 x16",
  "graphics": "7,168 CUDA Cores (20% More Cores than base 4070)",
  "screen": "DisplayPort 1.4a & HDMI 2.1a",
  "idealFor": [
    "1440p High Refresh Ray Tracing",
    "Sweet Spot Value Build",
    "GTA 6 High 1440p"
  ],
  "vibeKeywords": [
    "sweet-spot-gpu",
    "220w-efficient",
    "dlss-3",
    "1440p-king"
  ],
  "ecosystem": "Windows",
  "badge": "1440p Sweet Spot King",
  "pros": [
    "Best price-to-performance ratio in NVIDIA 40-series lineup",
    "Low 220W power consumption runs whisper quiet",
    "Crushes 1440p gaming with full Ray Tracing enabled"
  ],
  "cons": [
    "12GB VRAM is tight for extreme modded 4K texture packs",
    "12VHPWR connector needed"
  ],
  "upgradeViability": "Standard PCIe x16 Slot"
},
{
  "name": "AMD Radeon RX 7800 XT 16GB",
  "brand": "AMD",
  "category": "PC & GPUs",
  "price": 499,
  "cpu": "Navi 32 RDNA 3 (5nm GCD + 4x 6nm MCD)",
  "ram": "16GB GDDR6 (256-bit bus, 64MB Infinity Cache)",
  "storage": "PCIe 4.0 x16",
  "graphics": "3,840 Stream Processors (60 Compute Units)",
  "screen": "DisplayPort 2.1 & HDMI 2.1",
  "idealFor": [
    "Raw 1440p Raster Gaming",
    "Linux PC Gaming",
    "Future-Proof 16GB VRAM"
  ],
  "vibeKeywords": [
    "16gb-vram-sub500",
    "rdna-3",
    "displayport-2.1",
    "no-12vhpwr-pins"
  ],
  "ecosystem": "Windows",
  "badge": "16GB Sub-$500 Value",
  "pros": [
    "Full 16GB VRAM buffer at the $499 price tier",
    "DisplayPort 2.1 output included natively",
    "Uses standard dual 8-pin PCIe power cables without adapter worries"
  ],
  "cons": [
    "Ray tracing and upscaling fall slightly behind NVIDIA DLSS 3.5",
    "Power consumption is higher than RTX 4070"
  ],
  "upgradeViability": "Standard PCIe x16 Slot"
},
{
  "name": "Intel Arc A770 16GB Limited Edition",
  "brand": "Intel",
  "category": "PC & GPUs",
  "price": 289,
  "cpu": "ACM-G10 Alchemist Architecture (TSMC 6nm)",
  "ram": "16GB GDDR6 (256-bit bus, 560 GB/s)",
  "storage": "PCIe 4.0 x16",
  "graphics": "4,096 Shading Units (32 Xe Cores, 32 Ray Tracing Units)",
  "screen": "DisplayPort 2.0 & HDMI 2.1",
  "idealFor": [
    "Budget Video Editors",
    "AV1 Hardware Encoding",
    "Budget 16GB VRAM Builders"
  ],
  "vibeKeywords": [
    "16gb-sub300",
    "dual-av1-encoders",
    "xess-upscaling",
    "alchemist"
  ],
  "ecosystem": "Windows",
  "badge": "Sub-$300 16GB Champion",
  "pros": [
    "Unbeatable 16GB VRAM under $300",
    "Phenomenal dual AV1 hardware video encoders for Premiere and DaVinci",
    "Intel XeSS upscaling looks crisp in modern games"
  ],
  "cons": [
    "Requires motherboard with Resizable BAR enabled",
    "Older DirectX 9/11 titles have variable driver performance"
  ],
  "upgradeViability": "Standard PCIe x16 Slot"
},
{
  "name": "Xbox Series S (1TB Robot White / Carbon)",
  "brand": "Microsoft",
  "category": "Consoles & Handhelds",
  "price": 349,
  "cpu": "Custom AMD Zen 2 (8 Cores at 3.6GHz)",
  "ram": "10GB GDDR6",
  "storage": "1TB Custom NVMe SSD",
  "graphics": "Custom AMD RDNA 2 (4 TFLOPs)",
  "screen": "HDMI 2.1 (1440p up to 120fps, VRR)",
  "idealFor": [
    "Budget Living Room Gaming",
    "Xbox Game Pass Subscription",
    "College Dorm Setup"
  ],
  "vibeKeywords": [
    "budget-next-gen",
    "1tb-storage",
    "quick-resume",
    "ultra-compact"
  ],
  "ecosystem": "Universal",
  "badge": "Budget Next-Gen",
  "pros": [
    "Affordable entry into 9th-generation console gaming",
    "1TB SSD holds 25+ modern games without running out of space",
    "Super compact design fits inside any backpack or entertainment shelf"
  ],
  "cons": [
    "Target resolution is 1080p/1440p rather than native 4K",
    "No optical disc drive for physical games"
  ],
  "upgradeViability": "Seagate / WD Storage Expansion Card Slot"
},
{
  "name": "Lenovo Legion Go",
  "brand": "Lenovo",
  "category": "Consoles & Handhelds",
  "price": 699,
  "cpu": "AMD Ryzen Z1 Extreme (8 Cores, 16 Threads)",
  "ram": "16GB LPDDR5X-7500MHz",
  "storage": "512GB PCIe 4.0 NVMe SSD",
  "graphics": "AMD Radeon 780M (12 RDNA 3 CUs)",
  "screen": "8.8\" QHD+ (2560x1600) 144Hz 500 nits 16:10 IPS Touchscreen",
  "idealFor": [
    "Big-Screen Handheld Gamers",
    "FPS Mouse Shooter Mode",
    "Windows Game Pass"
  ],
  "vibeKeywords": [
    "detachable-truestrike-controllers",
    "8.8-inch-behemoth",
    "fps-mouse-mode",
    "built-in-kickstand"
  ],
  "ecosystem": "Windows",
  "badge": "8.8\" Giant Handheld",
  "pros": [
    "Enormous 8.8-inch 144Hz screen dwarfs Steam Deck and Switch",
    "Detachable TrueStrike controllers transform right joystick into vertical optical mouse",
    "Integrated metal kickstand"
  ],
  "cons": [
    "Heavy 854g carry weight",
    "Battery life at full 2560x1600 144Hz is around 1.5 to 2 hours in AAA games"
  ],
  "upgradeViability": "M.2 2242 PCIe 4.0 NVMe SSD + MicroSD Slot"
},
{
  "name": "Meta Quest 3S (128GB)",
  "brand": "Meta",
  "category": "Consoles & Handhelds",
  "price": 299,
  "cpu": "Qualcomm Snapdragon XR2 Gen 2",
  "ram": "8GB RAM",
  "storage": "128GB",
  "graphics": "Next-Gen Adreno GPU (2.5x Graphics Boost over Quest 2)",
  "screen": "Dual Fast-Switch LCD (1832x1920 per eye, 90/120Hz, Full Color Passthrough)",
  "idealFor": [
    "VR Beginners",
    "Batman: Arkham Shadow",
    "Mixed Reality at Home"
  ],
  "vibeKeywords": [
    "mixed-reality-sub300",
    "snapdragon-xr2-gen2",
    "color-passthrough",
    "touch-plus-controllers"
  ],
  "ecosystem": "Universal",
  "badge": "Best Value Mixed Reality",
  "pros": [
    "Full high-definition color mixed reality passthrough under $300",
    "Same powerful Snapdragon XR2 Gen 2 chip found in the $500 Quest 3",
    "Ring-free Touch Plus controllers have great haptic feedback"
  ],
  "cons": [
    "Fresnel optical lenses have smaller sweet spot than pancake optics",
    "Head strap is basic elastic fabric"
  ],
  "upgradeViability": "Elite Head Strap, Prescription Lenses & Link Cable"
},
{
  "name": "Garmin Epix Pro Gen 2 Sapphire 47mm",
  "brand": "Garmin",
  "category": "Wearables",
  "price": 899,
  "cpu": "Garmin Multi-Band GNSS Architecture",
  "ram": "Embedded",
  "storage": "32GB TopoActive Offline Maps",
  "graphics": "AMOLED GPU Engine",
  "screen": "1.3\" AMOLED Sapphire Crystal (Titanium Bezel, Built-in LED Flashlight)",
  "idealFor": [
    "Trail Runners",
    "Outdoor Athletes",
    "Health Tracking with AMOLED"
  ],
  "vibeKeywords": [
    "16-day-battery",
    "sapphire-titanium",
    "integrated-led-flashlight",
    "hill-score",
    "endurance-score"
  ],
  "ecosystem": "Universal",
  "badge": "AMOLED Outdoor Benchmark",
  "pros": [
    "Brilliant AMOLED screen paired with 16-day real-world battery life",
    "Physical multi-intensity white and red LED flashlight in watch chassis",
    "Multi-band GNSS with SatIQ auto-selects best satellite constellation"
  ],
  "cons": [
    "Premium price point",
    "No cellular LTE option"
  ],
  "upgradeViability": "QuickFit 22mm Swappable Straps"
},
{
  "name": "Samsung Galaxy Watch 6 Classic 47mm",
  "brand": "Samsung",
  "category": "Wearables",
  "price": 349,
  "cpu": "Exynos W930 (Dual-Core 1.4GHz)",
  "ram": "2GB RAM",
  "storage": "16GB",
  "graphics": "Mali-G68",
  "screen": "1.5\" Super AMOLED 480x480 (Sapphire Crystal with Rotating Physical Bezel)",
  "idealFor": [
    "Mechanical Watch Enthusiasts",
    "Office Professionals",
    "Health Tracking"
  ],
  "vibeKeywords": [
    "physical-rotating-bezel",
    "stainless-steel",
    "sapphire-crystal",
    "wear-os-4"
  ],
  "ecosystem": "Android",
  "badge": "Rotating Bezel Classic",
  "pros": [
    "Tactile physical click rotating bezel is the most satisfying way to navigate menus",
    "Polished stainless steel case resembles a luxury mechanical timepiece",
    "Body composition BIA sensor checks skeletal muscle and body fat"
  ],
  "cons": [
    "Battery lasts 30 to 40 hours (daily charging needed)",
    "Non-Samsung phones miss out on ECG and blood pressure readings"
  ],
  "upgradeViability": "One-Click Quick Release 20mm Bands"
},
{
  "name": "Whoop 4.0 Fitness Tracker",
  "brand": "Whoop",
  "category": "Wearables",
  "price": 239,
  "cpu": "Ultra-Low Power Photoplethysmography (PPG) Array",
  "ram": "Embedded",
  "storage": "Cloud Sync Core",
  "graphics": "None",
  "screen": "Zero Screen (Pure Fabric & Sensor Strap)",
  "idealFor": [
    "Pro Athletes",
    "Sleep Recovery Optimization",
    "Screen-Free Training"
  ],
  "vibeKeywords": [
    "screen-free",
    "sleep-recovery-score",
    "strain-coach",
    "wireless-battery-pack"
  ],
  "ecosystem": "Universal",
  "badge": "Athlete Recovery Tracker",
  "pros": [
    "Zero screens, zero vibrations, zero notifications to distract your focus",
    "Slip-on battery pack charges the device while you continue wearing it on your wrist",
    "Industry-standard Heart Rate Variability (HRV) recovery coaching algorithm"
  ],
  "cons": [
    "Requires ongoing monthly or annual subscription",
    "Cannot check time or timers on wrist"
  ],
  "upgradeViability": "Interchangeable SuperKnit Bands & Bicep Sleeves"
},
{
  "name": "Dell Alienware AW2725DF 360Hz QD-OLED",
  "brand": "Dell",
  "category": "Monitors",
  "price": 899,
  "cpu": "Alienware Quantum Dot Video Processor",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "2x DisplayPort 1.4, 1x HDMI 2.1 Pass-through",
  "screen": "26.7\" QHD (2560x1440) 360Hz 0.03ms QD-OLED (DisplayHDR True Black 400)",
  "idealFor": [
    "Esports Competitive Players (Apex, CS2, Valorant)",
    "Fast-Paced Shooters"
  ],
  "vibeKeywords": [
    "360hz-qd-oled",
    "0.03ms-pixel-response",
    "3-year-burn-in-warranty",
    "alienfx"
  ],
  "ecosystem": "Universal",
  "badge": "360Hz QD-OLED Esports",
  "pros": [
    "Unmatched combination of 360Hz refresh rate with 0.03ms instant pixel response",
    "QD-OLED delivers vibrant neon colors and true infinite contrast",
    "Full 3-year OLED burn-in warranty from Dell"
  ],
  "cons": [
    "Stand footprint takes up desk space",
    "Requires high-end GPU to output 360fps at 1440p"
  ],
  "upgradeViability": "VESA 100x100mm Compatible"
},
{
  "name": "Samsung Odyssey OLED G6 (27\" 360Hz)",
  "brand": "Samsung",
  "category": "Monitors",
  "price": 799,
  "cpu": "Samsung OLED Safeguard+ Dynamic Cooling",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "DisplayPort 1.4 & 2x HDMI 2.1",
  "screen": "27\" QHD (2560x1440) 360Hz 0.03ms OLED (G-Sync Compatible, FreeSync Premium Pro)",
  "idealFor": [
    "Competitive Gamers",
    "Fast Motion Tracking",
    "Glare-Free Desks"
  ],
  "vibeKeywords": [
    "pulsating-heatpipe",
    "360hz",
    "glare-free-oled",
    "metal-slim-stand"
  ],
  "ecosystem": "Universal",
  "badge": "360Hz Glare-Free OLED",
  "pros": [
    "OLED Glare Free matte technology eliminates window and desk lamp reflections",
    "Dynamic Cooling system uses a pulsating heatpipe to dissipate heat without noisy fans",
    "Super compact metal hexagon stand"
  ],
  "cons": [
    "External power brick",
    "No built-in speakers"
  ],
  "upgradeViability": "VESA 100mm Mount Compatible"
},
{
  "name": "Apple Pro Display XDR 32\" 6K",
  "brand": "Apple",
  "category": "Monitors",
  "price": 4999,
  "cpu": "Timing Controller (TCON) ASIC",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "Thunderbolt 3 (Up to 96W Host Charging) + 3x USB-C",
  "screen": "32\" 6K Retina (6016x3384) 1000 nits Sustained, 1600 nits Peak (576 Full Array Dimming Zones)",
  "idealFor": [
    "Hollywood Colorists",
    "Film Mastering",
    "High-End Animation Studios"
  ],
  "vibeKeywords": [
    "6k-retina-218ppi",
    "1000-nits-sustained",
    "576-dimming-zones",
    "reference-modes"
  ],
  "ecosystem": "Apple",
  "badge": "Hollywood 6K Reference",
  "pros": [
    "1,000 nits sustained full-screen brightness without thermal dimming",
    "True 6K (6016 x 3384) resolution provides 40% more screen real estate than 5K",
    "Pre-calibrated professional reference modes for Rec.709, P3-D65, HDR Video"
  ],
  "cons": [
    "Pro Stand is sold separately for $999",
    "60Hz refresh rate"
  ],
  "upgradeViability": "VESA Magnetic Mount Adapter Available"
},

  // ==========================================
  // EXTENDED MARKET WAVE 3 (MEGA EXPANSION)
  // ==========================================
{
  "name": "Lenovo Legion 9i (Liquid-Cooled Flagship)",
  "brand": "Lenovo",
  "category": "Laptops",
  "price": 3799,
  "cpu": "Intel Core i9-14900HX (24 Cores, 32 Threads)",
  "ram": "64GB DDR5-6400MHz Overclocked",
  "storage": "2TB PCIe 4.0 NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4090 16GB GDDR6 (175W Full Power)",
  "screen": "16\" 3.2K (3200x2000) 165Hz Mini-LED 1200 nits (100% DCI-P3, 100% Adobe RGB)",
  "idealFor": [
    "Extreme 4K Mobile Battlestations",
    "GTA 6 Extreme Ultra",
    "3D Architectural Flythroughs"
  ],
  "vibeKeywords": [
    "internal-liquid-cooling-pump",
    "forged-carbon-lid",
    "1200-nits-mini-led",
    "rtx-4090"
  ],
  "ecosystem": "Windows",
  "badge": "Liquid-Cooled King",
  "pros": [
    "Self-contained internal liquid cooling pump kicks in at 84°C GPU threshold",
    "Every forged carbon fiber lid pattern is one-of-a-kind unique",
    "1200-nit Mini-LED screen covers 100% Adobe RGB"
  ],
  "cons": [
    "High price point",
    "Dual power brick requirement for maximum overclocking"
  ],
  "upgradeViability": "Dual SO-DIMM Slots + Dual M.2 PCIe 4.0 SSD Bays"
},
{
  "name": "ASUS Zenbook Duo (2024 Dual-OLED)",
  "brand": "ASUS",
  "category": "Laptops",
  "price": 1699,
  "cpu": "Intel Core Ultra 9 185H (16 Cores)",
  "ram": "32GB LPDDR5X",
  "storage": "1TB PCIe 4.0 NVMe SSD",
  "graphics": "Intel Arc Graphics (8 Xe Cores)",
  "screen": "Dual 14\" 3K (2880x1800) 120Hz Lumina OLED Touchscreens (0.2ms, 500 nits)",
  "idealFor": [
    "Dual Screen Multitaskers",
    "Day Traders & Coders",
    "Mobile Production"
  ],
  "vibeKeywords": [
    "dual-14-inch-oled",
    "detachable-bluetooth-keyboard",
    "built-in-kickstand",
    "nearly-20-inches-screen"
  ],
  "ecosystem": "Windows",
  "badge": "Dual 3K OLED Screens",
  "pros": [
    "Two full-size 14-inch 120Hz OLED touchscreens stack vertically",
    "Detachable full-size physical keyboard snaps magnetically onto bottom screen",
    "Built-in adjustable kickstand supports portrait and landscape orientations"
  ],
  "cons": [
    "Thickness is 19.9mm when keyboard is sandwiched inside",
    "No dedicated GPU for heavy 3D gaming"
  ],
  "upgradeViability": "1x M.2 2280 NVMe SSD Slot"
},
{
  "name": "Lenovo Yoga Slim 7x (Snapdragon X Elite)",
  "brand": "Lenovo",
  "category": "Laptops",
  "price": 1199,
  "cpu": "Qualcomm Snapdragon X Elite (12 Cores, 45 TOPS NPU)",
  "ram": "16GB LPDDR5X",
  "storage": "512GB PCIe 4.0 SSD",
  "graphics": "Qualcomm Adreno GPU",
  "screen": "14.5\" 3K (2944x1840) 90Hz PureSight OLED Touch (1000 nits Peak, 100% DCI-P3)",
  "idealFor": [
    "All-Day Coffee Shop Work",
    "College Seminars",
    "Silent Computing"
  ],
  "vibeKeywords": [
    "snapdragon-x-elite",
    "copilot-plus",
    "1.28kg",
    "70wh-battery",
    "pure-sight-oled"
  ],
  "ecosystem": "Windows",
  "badge": "Silent ARM Ultralight",
  "pros": [
    "16+ hours of real-world multitasking on a single charge",
    "Stunning 3K 1000-nit OLED touch panel",
    "Ultra-thin 12.9mm profile weighs just 1.28kg"
  ],
  "cons": [
    "Some legacy x86 anti-cheat games have emulation limits",
    "Soldered memory"
  ],
  "upgradeViability": "Replaceable M.2 2242 PCIe Gen 4 SSD"
},
{
  "name": "HP Victus 15 (2024)",
  "brand": "HP",
  "category": "Laptops",
  "price": 749,
  "cpu": "AMD Ryzen 5 7535HS (6 Cores, 12 Threads)",
  "ram": "16GB DDR5 4800MHz",
  "storage": "512GB PCIe NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4050 6GB GDDR6 (75W)",
  "screen": "15.6\" FHD 144Hz IPS Anti-Glare Display",
  "idealFor": [
    "First-Time PC Gamers",
    "High School & College Students",
    "Casual Esports"
  ],
  "vibeKeywords": [
    "entry-value-gaming",
    "144hz-smooth",
    "omen-gaming-hub",
    "quiet-fans"
  ],
  "ecosystem": "Windows",
  "badge": "Best Value Under $750",
  "pros": [
    "Unbeatable price for an RTX 40-series laptop with DLSS 3 Frame Generation",
    "Full 144Hz smooth gaming panel",
    "Clean, understated chassis fits in school classrooms"
  ],
  "cons": [
    "Screen brightness is 250 nits (best in dimmer rooms)",
    "Single storage drive bay"
  ],
  "upgradeViability": "Dual SO-DIMM RAM Slots (Up to 32GB)"
},
{
  "name": "Dell Inspiron 16 Plus (7640)",
  "brand": "Dell",
  "category": "Laptops",
  "price": 1399,
  "cpu": "Intel Core Ultra 7 155H (16 Cores)",
  "ram": "16GB LPDDR5X",
  "storage": "1TB PCIe NVMe SSD",
  "graphics": "NVIDIA GeForce RTX 4060 8GB GDDR6 (60W)",
  "screen": "16\" 2.5K (2560x1600) 120Hz WQXGA Anti-Glare (300 nits, 100% sRGB)",
  "idealFor": [
    "STEM Engineering Students",
    "Financial Modeling",
    "Casual Gaming"
  ],
  "vibeKeywords": [
    "16-inch-workhorse",
    "rtx-4060",
    "aluminum-deck",
    "thunderbolt-4"
  ],
  "ecosystem": "Windows",
  "badge": "STEM Workhorse",
  "pros": [
    "High-resolution 2.5K 16:10 display provides expansive spreadsheet visibility",
    "Dedicated RTX 4060 handles CAD modeling and student engineering software",
    "Solid aluminum lid and chassis feel durable"
  ],
  "cons": [
    "GPU is 60W efficiency-tuned",
    "Keypad inclusion makes trackpad slightly offset"
  ],
  "upgradeViability": "1x M.2 2280 NVMe SSD Bay"
},
{
  "name": "Acer Swift Go 14 OLED",
  "brand": "Acer",
  "category": "Laptops",
  "price": 849,
  "cpu": "Intel Core Ultra 5 125H (14 Cores, Intel AI Boost)",
  "ram": "16GB LPDDR5X",
  "storage": "512GB PCIe 4.0 NVMe SSD",
  "graphics": "Intel Arc Graphics (7 Xe Cores)",
  "screen": "14\" 2.8K (2880x1800) 90Hz OLED CineCrystal (500 nits, 100% DCI-P3)",
  "idealFor": [
    "Budget OLED Seekers",
    "Creative Hobbyists",
    "Student Commuters"
  ],
  "vibeKeywords": [
    "2.8k-oled-sub900",
    "1440p-qhd-webcam",
    "1.3kg",
    "twinair-cooling"
  ],
  "ecosystem": "Windows",
  "badge": "Sub-$850 OLED Value",
  "pros": [
    "Brilliant 2.8K OLED screen with deep contrast under $850",
    "High quality 1440p QHD webcam with background blur",
    "Dual Thunderbolt 4 ports"
  ],
  "cons": [
    "Battery life is 8 to 9 hours",
    "Speakers lack deep low-end bass"
  ],
  "upgradeViability": "Dual M.2 SSD Slots"
},
{
  "name": "iPhone 15 Pro Max",
  "brand": "Apple",
  "category": "Smartphones",
  "price": 999,
  "cpu": "Apple A17 Pro (3nm 6-Core CPU, 6-Core GPU)",
  "ram": "8GB Unified LPDDR5",
  "storage": "256GB NVMe",
  "graphics": "Apple 6-Core GPU (Hardware Ray Tracing)",
  "screen": "6.7\" Super Retina XDR OLED 120Hz ProMotion (2000 nits)",
  "idealFor": [
    "Discounted Flagship Apple",
    "Console Quality Gaming",
    "5x Telephoto Shots"
  ],
  "vibeKeywords": [
    "titanium-frame",
    "action-button",
    "5x-tetraprism",
    "usb-c-10gbps"
  ],
  "ecosystem": "Apple",
  "badge": "Titanium Value Flagship",
  "pros": [
    "Grade 5 brushed titanium frame reduces weight by 19 grams over iPhone 14 Pro",
    "5x tetraprism optical zoom lens captures crisp distant subjects",
    "Fully supports Apple Intelligence features"
  ],
  "cons": [
    "Charges at 27W",
    "Lacks the dedicated Camera Control capacitive button on iPhone 16"
  ],
  "upgradeViability": "6+ Years iOS Support"
},
{
  "name": "iPhone 15",
  "brand": "Apple",
  "category": "Smartphones",
  "price": 699,
  "cpu": "Apple A16 Bionic (6-Core CPU, 5-Core GPU)",
  "ram": "6GB LPDDR5",
  "storage": "128GB NVMe",
  "graphics": "Apple 5-Core GPU",
  "screen": "6.1\" Super Retina XDR OLED (2000 nits, Dynamic Island)",
  "idealFor": [
    "Mainstream Apple Users",
    "Great Point & Shoot Cameras",
    "Lightweight Pocket Carry"
  ],
  "vibeKeywords": [
    "dynamic-island",
    "color-infused-glass",
    "48mp-main-camera",
    "usb-c"
  ],
  "ecosystem": "Apple",
  "badge": "Mainstream Value iPhone",
  "pros": [
    "Dynamic Island and 48MP high-resolution camera at a discounted price",
    "Color-infused frosted back glass resists oily fingerprints",
    "Universal USB-C charging connector"
  ],
  "cons": [
    "60Hz display refresh rate",
    "No Action Button"
  ],
  "upgradeViability": "6 Years iOS Software Updates"
},
{
  "name": "Samsung Galaxy S24+",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 999,
  "cpu": "Snapdragon 8 Gen 3 for Galaxy",
  "ram": "12GB LPDDR5X",
  "storage": "256GB UFS 4.0",
  "graphics": "Adreno 750",
  "screen": "6.7\" QHD+ Dynamic AMOLED 2X 1-120Hz (2600 nits Peak)",
  "idealFor": [
    "Big Screen Lovers without Stylus Need",
    "Heavy Multitaskers",
    "Galaxy AI"
  ],
  "vibeKeywords": [
    "qhd-plus-screen",
    "12gb-ram",
    "4900mah-battery",
    "45w-fast-charging"
  ],
  "ecosystem": "Android",
  "badge": "QHD+ Sweet Spot",
  "pros": [
    "Upgraded to crisp QHD+ resolution with full 12GB RAM standard",
    "Substantial 4,900mAh battery delivers almost identical endurance to S24 Ultra",
    "Sleek flat satin armor aluminum frame"
  ],
  "cons": [
    "Lacks the 5x optical periscope lens found on Ultra",
    "No S-Pen stylus"
  ],
  "upgradeViability": "7 Years Android OS Upgrades"
},
{
  "name": "POCO F6 Pro",
  "brand": "Xiaomi",
  "category": "Smartphones",
  "price": 499,
  "cpu": "Qualcomm Snapdragon 8 Gen 2 (4nm)",
  "ram": "12GB LPDDR5X",
  "storage": "512GB UFS 4.0",
  "graphics": "Adreno 740",
  "screen": "6.67\" WQHD+ (3200x1440) 120Hz Flow AMOLED (4000 nits Peak, 3840Hz PWM)",
  "idealFor": [
    "Hardcore Budget Gamers",
    "Extreme Value Spec Hunters",
    "Fast Charging Enthusiasts"
  ],
  "vibeKeywords": [
    "120w-hypercharge",
    "wqhd-plus-sub500",
    "snapdragon-8-gen-2",
    "liquidcool-4.0"
  ],
  "ecosystem": "Android",
  "badge": "120W HyperCharge Beast",
  "pros": [
    "Phenomenal 120W HyperCharge fills battery 0 to 100% in just 19 minutes",
    "Full 1440p WQHD+ display at a $499 price point",
    "Snapdragon 8 Gen 2 runs any modern 3D mobile game at max 60/120fps"
  ],
  "cons": [
    "No official water resistance rating beyond splash protection",
    "HyperOS has bundled promotional software"
  ],
  "upgradeViability": "3 Years Android OS Updates"
},
{
  "name": "Nothing Phone (2a) Plus",
  "brand": "Nothing",
  "category": "Smartphones",
  "price": 399,
  "cpu": "MediaTek Dimensity 7350 Pro (3.0GHz)",
  "ram": "12GB RAM",
  "storage": "256GB",
  "graphics": "Mali-G610 MC4",
  "screen": "6.7\" AMOLED 120Hz (1300 nits, Symmetrical 2.1mm Bezels)",
  "idealFor": [
    "College Students",
    "Minimalist Tech Aesthetics",
    "Sub-$400 Budget"
  ],
  "vibeKeywords": [
    "metallic-grey-glyph",
    "dimensity-7350-pro",
    "50mp-selfie",
    "transparent-design"
  ],
  "ecosystem": "Android",
  "badge": "Sub-$400 Style Icon",
  "pros": [
    "Upgraded 50MP front selfie camera captures 4K video",
    "Distinctive metallic grey transparent casing with Glyph lights",
    "Clean bloatware-free Nothing OS software"
  ],
  "cons": [
    "Plastic midframe instead of metal",
    "No wireless charging"
  ],
  "upgradeViability": "3 Years Major OS Updates + 4 Years Security"
},
{
  "name": "Apple iPad Air 11\" M2",
  "brand": "Apple",
  "category": "Tablets",
  "price": 599,
  "cpu": "Apple M2 (8-Core CPU, 9-Core GPU)",
  "ram": "8GB Unified Memory",
  "storage": "128GB NVMe",
  "graphics": "9-Core GPU",
  "screen": "10.86\" Liquid Retina IPS (500 nits, P3 Color)",
  "idealFor": [
    "University Students",
    "Digital Sketching",
    "Everyday iPad Workhorse"
  ],
  "vibeKeywords": [
    "m2-air",
    "apple-pencil-pro",
    "landscape-webcam",
    "lightweight-462g"
  ],
  "ecosystem": "Apple",
  "badge": "M2 Portable Air",
  "pros": [
    "M2 silicon delivers double the performance of older A-series iPads",
    "Supports Apple Pencil Pro barrel roll and haptic squeeze",
    "Lightweight 462g body is effortless to carry in any bag"
  ],
  "cons": [
    "60Hz display refresh rate",
    "No Face ID (uses top button Touch ID)"
  ],
  "upgradeViability": "6+ Years iPadOS Support"
},
{
  "name": "Samsung Galaxy Tab A9+",
  "brand": "Samsung",
  "category": "Tablets",
  "price": 219,
  "cpu": "Qualcomm Snapdragon 695 (8 Cores)",
  "ram": "4GB RAM",
  "storage": "64GB (MicroSD Expandable up to 1TB)",
  "graphics": "Adreno 619",
  "screen": "11.0\" 90Hz WUXGA Display (1920x1200)",
  "idealFor": [
    "Kids & Family Media",
    "Bedside Netflix & YouTube",
    "E-Book Reading"
  ],
  "vibeKeywords": [
    "sub-250-value",
    "90hz-smooth",
    "quad-speakers-dolby",
    "microsd-slot"
  ],
  "ecosystem": "Android",
  "badge": "Best Budget Family Tablet",
  "pros": [
    "Superb 90Hz refresh rate under $220",
    "Quad speakers with Dolby Atmos sound surprisingly loud and punchy",
    "Expandable MicroSD card slot holds movies offline"
  ],
  "cons": [
    "4GB RAM is best for single-app streaming rather than heavy multitasking",
    "No S-Pen stylus support"
  ],
  "upgradeViability": "MicroSD Card Slot (Up to 1TB)"
},
{
  "name": "Xiaomi Pad 6S Pro 12.4",
  "brand": "Xiaomi",
  "category": "Tablets",
  "price": 649,
  "cpu": "Qualcomm Snapdragon 8 Gen 2",
  "ram": "12GB LPDDR5X",
  "storage": "512GB UFS 4.0",
  "graphics": "Adreno 740",
  "screen": "12.4\" 3K (3048x2032) 144Hz 3:2 Display (900 nits, Dolby Vision)",
  "idealFor": [
    "Professional Illustrators",
    "Productivity Desktop Mode",
    "Fast 120W Tablet Charging"
  ],
  "vibeKeywords": [
    "120w-hypercharge-tablet",
    "3k-144hz",
    "snapdragon-8-gen-2",
    "6-speakers"
  ],
  "ecosystem": "Android",
  "badge": "120W HyperCharge Tablet",
  "pros": [
    "First tablet with 120W charging (10,000mAh battery fills to 100% in 35 mins)",
    "Ultra-smooth 144Hz 3K display with productivity 3:2 ratio",
    "Snapdragon 8 Gen 2 flagship power under $650"
  ],
  "cons": [
    "Stylus and keyboard cover must be imported or purchased separately",
    "Tablet software ecosystem has fewer tablet-optimized apps than iPadOS"
  ],
  "upgradeViability": "3 Years Android OS Updates"
},
{
  "name": "Beyerdynamic DT 990 Pro (80/250 Ohm)",
  "brand": "Beyerdynamic",
  "category": "Audio",
  "price": 159,
  "cpu": "Passive Wired Studio Monitors",
  "ram": "None",
  "storage": "None",
  "graphics": "None",
  "screen": "Open-Back Dynamic Transducers (5Hz - 35,000Hz)",
  "idealFor": [
    "Audio Mixing & Editing",
    "FPS Spatial Footstep Soundstage",
    "Gaming Streamers"
  ],
  "vibeKeywords": [
    "open-back-classic",
    "made-in-germany",
    "velour-cloud-pads",
    "extreme-spatial-separation"
  ],
  "ecosystem": "Universal",
  "badge": "Legendary Studio Reference",
  "pros": [
    "Legendary wide soundstage helps pinpoint enemy footstep locations in FPS games",
    "Ultra-plush silver velour ear pads feel like pillows for 8-hour sessions",
    "Rugged German steel headband construction lasts decades"
  ],
  "cons": [
    "Treble spike around 8kHz can sound bright to treble-sensitive ears",
    "Attached coiled cable is non-detachable without soldering"
  ],
  "upgradeViability": "Easily replaceable headband pads and ear cushions available forever"
},
{
  "name": "Shure SE215 Professional Sound Isolating Earphones",
  "brand": "Shure",
  "category": "Audio",
  "price": 99,
  "cpu": "Single Dynamic MicroDriver",
  "ram": "None",
  "storage": "None",
  "graphics": "None",
  "screen": "Dynamic MicroDriver with MMCX Detachable Cable",
  "idealFor": [
    "Live Stage Musicians",
    "Drummers",
    "Passive Noise Isolation on Planes"
  ],
  "vibeKeywords": [
    "mmcx-detachable",
    "37db-passive-isolation",
    "over-the-ear-wireform",
    "stage-iem"
  ],
  "ecosystem": "Universal",
  "badge": "Stage Musician Standard",
  "pros": [
    "Blocks up to 37dB of ambient noise naturally using foam sleeves without battery needed",
    "MMCX gold-plated connectors allow replacing broken cables easily",
    "Ergonomic over-the-ear wireform cable stays locked during movement"
  ],
  "cons": [
    "Wired 3.5mm connection requires dongle on modern smartphones",
    "Bass is warm rather than sub-bass emphasized"
  ],
  "upgradeViability": "Detachable MMCX Cables + Wireless Bluetooth Adapter Cables"
},
{
  "name": "JBL Tour One M2",
  "brand": "JBL",
  "category": "Audio",
  "price": 249,
  "cpu": "JBL True Adaptive ANC Engine",
  "ram": "Embedded",
  "storage": "Firmware",
  "graphics": "None",
  "screen": "40mm Dynamic Drivers (JBL Pro Sound, Hi-Res Certified)",
  "idealFor": [
    "Commuters",
    "Bass Enthusiasts",
    "Affordable Flagship ANC"
  ],
  "vibeKeywords": [
    "50-hr-battery",
    "true-adaptive-anc",
    "personi-fi-2",
    "foldable-case"
  ],
  "ecosystem": "Universal",
  "badge": "50-Hour Adaptive ANC",
  "pros": [
    "50 hours of battery life with ANC off, 30 hours with ANC on",
    "Personi-Fi 2.0 creates personalized hearing sound profile",
    "Warm, energetic JBL bass tuning makes modern pop and hip-hop come alive"
  ],
  "cons": [
    "Plastic hinges make faint click when folding",
    "App EQ requires slight tweaking out of the box"
  ],
  "upgradeViability": "Swappable Ear Cushions"
},
{
  "name": "Beats Studio Pro",
  "brand": "Apple",
  "category": "Audio",
  "price": 249,
  "cpu": "Custom Beats Acoustic Silicon (Ultra-Low Distortion)",
  "ram": "Embedded",
  "storage": "Firmware",
  "graphics": "None",
  "screen": "40mm Custom Active Transducers (USB-C Lossless Audio 24-bit/48kHz)",
  "idealFor": [
    "Cross-Platform Users (iOS & Android)",
    "Lossless USB-C Audio",
    "Gym Workouts"
  ],
  "vibeKeywords": [
    "usb-c-lossless-dac",
    "personalized-spatial-audio",
    "one-touch-pairing-both-os",
    "40-hr-battery"
  ],
  "ecosystem": "Universal",
  "badge": "Universal Lossless Audio",
  "pros": [
    "Built-in USB-C DAC enables true 24-bit/48kHz lossless digital audio",
    "Full native one-touch pairing on BOTH Apple iOS and Google Android",
    "Punchy modern acoustic tuning with clean vocal clarity"
  ],
  "cons": [
    "Clamp force on temples is firm during first week of wear",
    "No wear-detection auto-pause sensors"
  ],
  "upgradeViability": "Swappable 3.5mm and USB-C Cables"
},
{
  "name": "NVIDIA GeForce RTX 4070 Ti Super 16GB",
  "brand": "NVIDIA",
  "category": "PC & GPUs",
  "price": 799,
  "cpu": "AD103 Ada Lovelace (Expanded 256-bit Bus)",
  "ram": "16GB GDDR6X (256-bit, 672 GB/s)",
  "storage": "PCIe 4.0 x16",
  "graphics": "8,448 CUDA Cores (3rd Gen RT Cores, 4th Gen Tensor)",
  "screen": "DisplayPort 1.4a & HDMI 2.1a",
  "idealFor": [
    "High Refresh 1440p / 4K Gaming",
    "VRAM Intensive Video Editing",
    "AI Model Fine-Tuning"
  ],
  "vibeKeywords": [
    "16gb-vram-upgrade",
    "256-bit-bus",
    "dlss-3.5",
    "ad103-die"
  ],
  "ecosystem": "Windows",
  "badge": "16GB 1440p/4K Weapon",
  "pros": [
    "Upgraded to full 16GB VRAM on a wide 256-bit memory bus",
    "Crushes 1440p max settings and runs 4K comfortably with DLSS",
    "Solid 285W power envelope is easy to cool"
  ],
  "cons": [
    "Priced at $799",
    "12VHPWR cable required"
  ],
  "upgradeViability": "Standard PCIe x16 Slot"
},
{
  "name": "NVIDIA GeForce RTX 4060 Ti 16GB",
  "brand": "NVIDIA",
  "category": "PC & GPUs",
  "price": 449,
  "cpu": "AD106 Ada Lovelace",
  "ram": "16GB GDDR6 (128-bit bus, 32MB L2 Cache)",
  "storage": "PCIe 4.0 x8",
  "graphics": "4,352 CUDA Cores",
  "screen": "DisplayPort 1.4a & HDMI 2.1a",
  "idealFor": [
    "Budget AI Machine Learning (Stable Diffusion)",
    "High VRAM 1080p/1440p",
    "Content Creation"
  ],
  "vibeKeywords": [
    "16gb-sub450",
    "low-165w-tdp",
    "dlss-3",
    "cuda-budget-ai"
  ],
  "ecosystem": "Windows",
  "badge": "Budget 16GB AI GPU",
  "pros": [
    "Cheapest NVIDIA GPU with 16GB VRAM for local AI and large texture packs",
    "Ultra-efficient 165W power draw runs on modest 500W power supplies",
    "DLSS 3 Frame Generation support"
  ],
  "cons": [
    "128-bit memory bus limits 4K bandwidth",
    "Gaming performance is close to 8GB variant in raster games"
  ],
  "upgradeViability": "Standard PCIe Slot"
},
{
  "name": "NVIDIA GeForce RTX 4060 8GB",
  "brand": "NVIDIA",
  "category": "PC & GPUs",
  "price": 299,
  "cpu": "AD107 Ada Lovelace",
  "ram": "8GB GDDR6 (128-bit)",
  "storage": "PCIe 4.0 x8",
  "graphics": "3,072 CUDA Cores",
  "screen": "DisplayPort 1.4a & HDMI 2.1a",
  "idealFor": [
    "1080p Max Settings",
    "Esports Titles (Valorant, CS2, Fortnite)",
    "Budget Prebuilts"
  ],
  "vibeKeywords": [
    "sub-300-sub-115w",
    "dlss-3-frame-gen",
    "whisper-quiet",
    "1080p-standard"
  ],
  "ecosystem": "Windows",
  "badge": "115W Power Efficiency King",
  "pros": [
    "Incredibly efficient 115W power consumption needs only a single 8-pin power plug",
    "Enables DLSS 3 Frame Generation under $300",
    "Small dual-fan cards fit in compact Mini-ITX cases"
  ],
  "cons": [
    "8GB VRAM requires lowering texture settings in modern 2024 unoptimized titles",
    "Best suited for 1080p rather than 1440p"
  ],
  "upgradeViability": "Standard PCIe x16 Slot"
},
{
  "name": "NZXT Player: Two Gaming PC",
  "brand": "NZXT",
  "category": "PC & GPUs",
  "price": 1599,
  "cpu": "AMD Ryzen 7 7700X (8 Cores, 16 Threads, 5.4GHz Max)",
  "ram": "32GB DDR5-6000MHz RGB",
  "storage": "1TB NVMe PCIe 4.0 SSD",
  "graphics": "NVIDIA GeForce RTX 4070 12GB GDDR6X",
  "screen": "Supports up to 4 Displays (DP/HDMI)",
  "idealFor": [
    "Turn-Key 1440p Gaming",
    "High Refresh Esports",
    "Clean White Minimalist Desks"
  ],
  "vibeKeywords": [
    "nzxt-h5-flow",
    "clean-cable-management",
    "liquid-cooling",
    "ready-to-game"
  ],
  "ecosystem": "Windows",
  "badge": "Clean 1440p Prebuilt",
  "pros": [
    "Flawless clean cable management in iconic NZXT H5 Flow glass case",
    "Kraken liquid cooler keeps Ryzen 7700X at chill temperatures",
    "Plug-and-play warranty backing with zero bloatware"
  ],
  "cons": [
    "1TB SSD will require a second M.2 drive after installing multiple 100GB games",
    "Premium pricing compared to building yourself"
  ],
  "upgradeViability": "Standard AM5 Motherboard (Upgradeable CPU, GPU, 2x M.2 Slots)"
},
{
  "name": "Sony PlayStation 5 Slim Digital Edition",
  "brand": "Sony",
  "category": "Consoles & Handhelds",
  "price": 449,
  "cpu": "AMD Zen 2 (8 Cores at 3.5GHz)",
  "ram": "16GB GDDR6",
  "storage": "1TB Ultra-Fast Custom SSD",
  "graphics": "Custom AMD RDNA 2 (10.28 TFLOPs)",
  "screen": "HDMI 2.1 (4K 120Hz, VRR, ALLM)",
  "idealFor": [
    "All-Digital Gamers",
    "PlayStation Plus Extra/Deluxe",
    "Sleek Living Room Setup"
  ],
  "vibeKeywords": [
    "all-digital-slim",
    "dualsense-haptics",
    "modular-disc-upgradeable",
    "1tb-storage"
  ],
  "ecosystem": "Universal",
  "badge": "All-Digital PS5 Slim",
  "pros": [
    "Slimmer aesthetic profile fits easily into TV cabinets",
    "Official modular disc drive can be purchased and attached later anytime",
    "1TB of high-speed internal storage"
  ],
  "cons": [
    "Cannot play physical second-hand disc games out of the box",
    "Vertical stand is sold separately"
  ],
  "upgradeViability": "Add-on PS5 Disc Drive + Open M.2 NVMe SSD Bay (Up to 8TB)"
},
{
  "name": "Nintendo Switch OLED Model",
  "brand": "Nintendo",
  "category": "Consoles & Handhelds",
  "price": 349,
  "cpu": "NVIDIA Custom Tegra Processor",
  "ram": "4GB LPDDR4",
  "storage": "64GB Onboard Flash",
  "graphics": "NVIDIA Maxwell GPU",
  "screen": "7.0\" OLED 720p Handheld (1080p Docked to TV)",
  "idealFor": [
    "Casual Couch Gaming",
    "Zelda Tears of the Kingdom",
    "Travel Flights"
  ],
  "vibeKeywords": [
    "7-inch-oled",
    "wide-adjustable-kickstand",
    "wired-lan-dock",
    "handheld-mastery"
  ],
  "ecosystem": "Universal",
  "badge": "OLED Handheld Classic",
  "pros": [
    "7.0-inch OLED screen delivers vibrant saturated colors and deep black levels",
    "Wide sturdy metal kickstand can be angled at any degree on a table",
    "Massive physical and digital library of classic Nintendo masterpieces"
  ],
  "cons": [
    "Internal hardware is showing age on ambitious open-world titles",
    "Joy-Cons require care to avoid drift"
  ],
  "upgradeViability": "MicroSD Card Slot (Up to 2TB)"
},
{
  "name": "PlayStation Portal Remote Player",
  "brand": "Sony",
  "category": "Consoles & Handhelds",
  "price": 199,
  "cpu": "Qualcomm Snapdragon 662 Video Streaming SoC",
  "ram": "3GB RAM",
  "storage": "Firmware Flash",
  "graphics": "Integrated Decoder",
  "screen": "8.0\" 1080p 60Hz LCD Touchscreen with Integrated DualSense Controller",
  "idealFor": [
    "Playing PS5 from Bed",
    "When TV is Occupied by Family",
    "Home Wi-Fi Streaming"
  ],
  "vibeKeywords": [
    "ps5-remote-play",
    "full-dualsense-haptics",
    "8-inch-1080p",
    "sub-200-handheld"
  ],
  "ecosystem": "Universal",
  "badge": "PS5 Bedside Companion",
  "pros": [
    "Splits a full physical DualSense controller on either side of an 8-inch screen",
    "Full haptic feedback and adaptive triggers match the home console feel",
    "Lets you play your PS5 games when someone else is watching the TV"
  ],
  "cons": [
    "Requires a PlayStation 5 console and good Wi-Fi router to function (not a standalone console)",
    "No Bluetooth headphone pairing (uses 3.5mm jack or PlayStation Link)"
  ],
  "upgradeViability": "PlayStation Link Wireless Earbuds / Headset Support"
},
{
  "name": "Garmin Forerunner 965 AMOLED",
  "brand": "Garmin",
  "category": "Wearables",
  "price": 599,
  "cpu": "Garmin Endurance Multi-Band Architecture",
  "ram": "Embedded",
  "storage": "32GB Music & Topo Maps",
  "graphics": "AMOLED GPU",
  "screen": "1.4\" AMOLED Touchscreen (Titanium Bezel, Gorilla Glass DX)",
  "idealFor": [
    "Triathletes",
    "Marathon Training",
    "Data-Driven Runners"
  ],
  "vibeKeywords": [
    "23-day-battery",
    "titanium-bezel",
    "wrist-based-running-dynamics",
    "training-readiness"
  ],
  "ecosystem": "Universal",
  "badge": "Triathlon AMOLED King",
  "pros": [
    "Up to 23 days of battery life in smartwatch mode and 31 hours in GPS mode",
    "Lightweight 53g titanium bezel doesn't bounce during running cadence",
    "Detailed training readiness, acute load, and stamina metrics"
  ],
  "cons": [
    "No microphone or speaker for answering phone calls",
    "Screen brightness in direct noon sun is slightly behind Fenix 8"
  ],
  "upgradeViability": "QuickFit 22mm Swappable Straps"
},
{
  "name": "OnePlus Watch 2",
  "brand": "OnePlus",
  "category": "Wearables",
  "price": 299,
  "cpu": "Dual-Engine: Snapdragon W5 Gen 1 + BES2700 Low-Power Chip",
  "ram": "2GB LPDDR4X",
  "storage": "32GB",
  "graphics": "Adreno A702",
  "screen": "1.43\" AMOLED 466x466 (Sapphire Crystal, 1000 nits)",
  "idealFor": [
    "Long Battery WearOS Fans",
    "Android Users",
    "Fitness Tracking"
  ],
  "vibeKeywords": [
    "dual-engine-100h",
    "sapphire-crystal",
    "stainless-steel",
    "wear-os-4"
  ],
  "ecosystem": "Android",
  "badge": "100-Hour WearOS King",
  "pros": [
    "Revolutionary Dual-Engine architecture delivers 100 hours of true Wear OS battery life",
    "Scratch-resistant sapphire crystal glass on a stainless steel case under $300",
    "Fast VOOC charging provides a full day of battery in 10 minutes"
  ],
  "cons": [
    "No crown scrolling (crown is a click button only)",
    "Only one physical 46mm case size (large on petite wrists)"
  ],
  "upgradeViability": "Standard 22mm Quick-Release Watch Straps"
},
{
  "name": "Amazfit T-Rex 3 Rugged Smartwatch",
  "brand": "Amazfit",
  "category": "Wearables",
  "price": 279,
  "cpu": "Low-Power Dual-Core MCU with Offline AI Assistant",
  "ram": "Embedded",
  "storage": "32GB Offline Maps",
  "graphics": "Vector AMOLED",
  "screen": "1.5\" AMOLED (2000 nits Peak, Glove Mode, Stainless Steel Bezel)",
  "idealFor": [
    "Outdoor Adventurers on a Budget",
    "Mud Runs & Spartan Races",
    "Extreme Cold"
  ],
  "vibeKeywords": [
    "27-day-battery",
    "2000-nits",
    "free-offline-maps",
    "military-grade-tough"
  ],
  "ecosystem": "Universal",
  "badge": "27-Day Budget Outdoor Tank",
  "pros": [
    "Incredible 27 days of typical battery life and up to 42 hours continuous GPS",
    "Blinding 2,000 nit AMOLED display with night display red-light mode",
    "Operates reliably in extreme temperatures down to -30°C"
  ],
  "cons": [
    "Zepp OS app store has fewer third-party apps than Wear OS or watchOS",
    "Bold military tactical look may not suit formal wear"
  ],
  "upgradeViability": "Standard 22mm Straps"
},
{
  "name": "LG UltraGear 27GS95QE 1440p OLED (240Hz)",
  "brand": "LG",
  "category": "Monitors",
  "price": 799,
  "cpu": "LG Micro Lens Array (MLA+) OLED Processor",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "DisplayPort 1.4 DSC & 2x HDMI 2.1 Pass-through",
  "screen": "26.5\" QHD (2560x1440) 240Hz 0.03ms WOLED (1300 nits Peak HDR, Anti-Glare)",
  "idealFor": [
    "Competitive Fast Shooters",
    "27-Inch Sweet Spot",
    "Zero Motion Blur"
  ],
  "vibeKeywords": [
    "mla-plus-oled",
    "240hz-0.03ms",
    "anti-glare-matte",
    "g-sync-compatible"
  ],
  "ecosystem": "Universal",
  "badge": "27\" 1440p OLED Champion",
  "pros": [
    "Micro Lens Array+ (MLA) technology delivers brighter highlights without burn-in risk",
    "Perfect 27-inch 1440p size favored by competitive tournament players",
    "Instant 0.03ms pixel transition eliminates all ghosting and overshoot"
  ],
  "cons": [
    "Matte anti-glare finish has subtle grain on pure white backgrounds",
    "No built-in speakers"
  ],
  "upgradeViability": "VESA 100x100mm Mount"
},
{
  "name": "MSI MPG 321URX QD-OLED 4K (240Hz)",
  "brand": "MSI",
  "category": "Monitors",
  "price": 949,
  "cpu": "MSI OLED Care 2.0 & Heatsink Management",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "DisplayPort 1.4a, 2x HDMI 2.1 (48Gbps), USB-C 90W PD",
  "screen": "31.5\" 4K UHD 240Hz 0.03ms 3rd Gen QD-OLED (DisplayHDR True Black 400)",
  "idealFor": [
    "High-End PC Battlestations",
    "PS5 4K 120Hz + PC Dual Setup",
    "USB-C Laptop Docking"
  ],
  "vibeKeywords": [
    "sub-1000-4k-oled",
    "graphene-film-fanless",
    "90w-usb-c-kvm",
    "3-year-burn-in-warranty"
  ],
  "ecosystem": "Universal",
  "badge": "Best Value 4K 240Hz QD-OLED",
  "pros": [
    "Priced significantly lower than rival 32-inch 4K QD-OLED monitors",
    "Custom graphene thermal heatsink operates completely silently with zero fans",
    "Full 90W USB-C Power Delivery and built-in KVM switch"
  ],
  "cons": [
    "Stand base has wide angled prongs",
    "Firmware updates require Windows PC connected via USB-B"
  ],
  "upgradeViability": "Standard VESA 100mm Mount + User USB Firmware Updates"
},
{
  "name": "ASUS TUF Gaming VG27AQ3A (180Hz)",
  "brand": "ASUS",
  "category": "Monitors",
  "price": 209,
  "cpu": "ASUS Extreme Low Motion Blur (ELMB) Engine",
  "ram": "Embedded",
  "storage": "None",
  "graphics": "DisplayPort 1.2 & 2x HDMI 2.0",
  "screen": "27\" QHD (2560x1440) 180Hz 1ms Fast IPS (130% sRGB, FreeSync Premium)",
  "idealFor": [
    "Best Budget 1440p Gaming",
    "College Battlestations",
    "Multi-Monitor Workspaces"
  ],
  "vibeKeywords": [
    "sub-220-1440p-180hz",
    "fast-ips",
    "elmb-sync",
    "shadow-boost"
  ],
  "ecosystem": "Universal",
  "badge": "Best Budget 1440p Monitor",
  "pros": [
    "Unbeatable value getting 1440p resolution and 180Hz refresh rate under $220",
    "Fast IPS panel delivers wide viewing angles and vibrant 130% sRGB colors",
    "ELMB Sync allows simultaneous motion blur reduction and adaptive sync"
  ],
  "cons": [
    "Stand only tilts (no height adjustment without a monitor arm)",
    "HDR is basic HDR10"
  ],
  "upgradeViability": "VESA 100x100mm Compatible for Monitor Arms"
},
];

module.exports = {
  EXTENDED_MARKET_CATALOG
};
