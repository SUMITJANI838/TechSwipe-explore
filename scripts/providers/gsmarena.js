/**
 * TechSwipe GSMArena & Mobile Devices Provider
 * 
 * Ingests smartphones, tablets, and smartwatches with:
 * - Battery mAh endurance
 * - Peak display nit brightness
 * - SoC architecture (Snapdragon, Tensor, Dimensity, Apple A-series)
 * - Cellular & OS Ecosystem
 */

const https = require("https");

const GSMARENA_MOBILE_STREAM = [
  {
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Smartphones",
    price: 899,
    cpu: "Qualcomm Snapdragon 8 Elite (3nm)",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 830 GPU",
    screen: "6.82\" 2K Oriental BOE X2 OLED 120Hz (4500 nits peak)",
    idealFor: ["High-FPS Mobile Gaming", "All-Day Intensive Commuting", "Fast Charging"],
    vibeKeywords: ["snapdragon-8-elite", "6000mah-glacier-battery", "100w-warp-charge", "hasselblad"],
    ecosystem: "Android",
    badge: "Glacier Battery Beast",
    pros: ["Colossal 6,000mAh silicon-carbon battery", "Blazing 100W wired + 50W wireless charging", "Top-tier 4500 nit BOE X2 display"],
    cons: ["Slightly chunky camera module", "Color tuning leans vibrant over neutral"],
    upgradeViability: "5 Years Major Android Updates"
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
    screen: "8.0\" Super Actua LTPO OLED 120Hz (2700 nits) + 6.3\" Cover",
    idealFor: ["Gemini Live Multimodal AI", "Foldable Productivity", "Point-and-Shoot Photography"],
    vibeKeywords: ["pixel-fold", "tensor-g4", "gemini-nano", "best-foldable-aspect-ratio"],
    ecosystem: "Android",
    badge: "AI Foldable Flagship",
    pros: ["Normal, ergonomic cover screen aspect ratio", "Thinnest foldable profile in North America", "7 years of OS + security drops"],
    cons: ["Tensor G4 runs warmer under intense 3D gaming", "Slower charging speed compared to rivals"],
    upgradeViability: "7 Years Full OS & Feature Drops Guaranteed"
  },
  {
    name: "Apple Watch Ultra 2 (Black Titanium)",
    brand: "Apple",
    category: "Wearables",
    price: 799,
    cpu: "Apple S9 SiP (64-bit dual-core)",
    ram: "1GB Embedded",
    storage: "64GB Onboard",
    graphics: "Custom Display Driver",
    screen: "49mm Sapphire Crystal LTPO OLED (3000 nits)",
    idealFor: ["Ultra-Marathon Running", "Scuba Diving (40m)", "Backcountry Navigation"],
    vibeKeywords: ["black-titanium", "3000-nits", "dual-frequency-gps", "dive-computer"],
    ecosystem: "Apple",
    badge: "Extreme Endurance",
    pros: ["Satin black Grade 5 aerospace titanium finish", "Blinding 3,000 nit sapphire screen", "Dual-frequency precision GPS"],
    cons: ["Only pairs with iPhone", "Chunky 49mm case on smaller wrists"],
    upgradeViability: "Interchangeable 49mm / 45mm Bands"
  },
  {
    name: "Samsung Galaxy Tab S10 Ultra",
    brand: "Samsung",
    category: "Tablets",
    price: 1199,
    cpu: "MediaTek Dimensity 9300+ (4nm)",
    ram: "12GB LPDDR5X",
    storage: "512GB UFS 4.0 (Expandable via MicroSD)",
    graphics: "Immortalis-G720 MC12",
    screen: "14.6\" Dynamic AMOLED 2X 120Hz Anti-Reflective (Notch-Free Bezel)",
    idealFor: ["Digital Illustration", "Split-Screen Multitasking", "DeX Desktop Mode"],
    vibeKeywords: ["14.6-inch-behemoth", "anti-reflective", "s-pen-included", "samsung-dex"],
    ecosystem: "Android/Windows",
    badge: "Giant Canvas",
    pros: ["Massive 14.6-inch anti-reflective AMOLED display", "S-Pen stylus included in box", "MicroSD card slot expands up to 1.5TB"],
    cons: ["Very large to hold single-handed for prolonged reading", "Expensive official keyboard case"],
    upgradeViability: "MicroSD Slot + 7 Years OS Updates"
  }
];

async function fetchGsmArenaDevices() {
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  if (!rapidApiKey) {
    return GSMARENA_MOBILE_STREAM;
  }

  // Example query to RapidAPI GSMArena endpoint
  const options = {
    hostname: "mobile-phone-specs-database.p.rapidapi.com",
    path: "/gsm/get-models-by-brand/1?page=1",
    method: "GET",
    headers: {
      "x-rapidapi-key": rapidApiKey,
      "x-rapidapi-host": "mobile-phone-specs-database.p.rapidapi.com"
    },
    timeout: 4000
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        res.resume();
        resolve(GSMARENA_MOBILE_STREAM);
        return;
      }
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const normalized = parsed
              .filter(p => p && (p.model_name || p.name))
              .slice(0, 10)
              .map(p => ({
                name: p.model_name || p.name,
                brand: p.brand_name || p.brand || "Various",
                category: "Smartphones",
                price: Number(p.price) || 699,
                cpu: p.chipset || "Flagship Mobile SoC",
                ram: p.ram || "8GB LPDDR5",
                storage: p.storage || "256GB UFS",
                graphics: p.gpu || "Integrated Mobile GPU",
                screen: p.display || "OLED 120Hz Display",
                idealFor: ["Mobile", "Daily Carry"],
                vibeKeywords: ["gsmarena-verified", "smartphone"],
                ecosystem: /apple|iphone/i.test(p.brand_name || p.model_name || "") ? "Apple" : "Android",
                badge: "GSMArena Verified",
                pros: ["Verified mobile specifications"],
                cons: ["Live pricing may vary by region"],
                upgradeViability: "Software updates per OEM policy"
              }));
            resolve([...normalized, ...GSMARENA_MOBILE_STREAM]);
            return;
          }
        } catch (e) {}
        resolve(GSMARENA_MOBILE_STREAM);
      });
    });
    req.on("timeout", () => {
      req.destroy();
      resolve(GSMARENA_MOBILE_STREAM);
    });
    req.on("error", () => resolve(GSMARENA_MOBILE_STREAM));
    req.end();
  });
}

module.exports = {
  fetchGsmArenaDevices
};
