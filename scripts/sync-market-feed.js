/**
 * TechSwipe Master Multi-API 15-Day Market Synchronization Worker
 * 
 * Aggregates hardware data from 5 specialized sources:
 * 1. Best Buy Developer API (Laptops, Monitors, Audio, PC & GPUs, Consoles)
 * 2. GSMArena / RapidAPI (Smartphones, Tablets, Wearables)
 * 3. Open Icecat B2B Catalog (Motherboard blueprints, RAM slots, M.2 expandability, TDP)
 * 4. TechPowerUp / PassMark Benchmarks (Hardware tiers, GTA 6 readiness, branch tags)
 * 
 * Merges, deduplicates, normalizes, and atomically writes to electronicsData.json.
 */

const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "electronicsData.json");

// Import Providers
const { fetchBestBuyProducts } = require("./providers/bestbuy");
const { fetchGsmArenaDevices } = require("./providers/gsmarena");
const { fetchIcecatBlueprint } = require("./providers/icecat");
const { EXTENDED_MARKET_CATALOG } = require("./providers/marketCatalogFeed");
const { 
  calculateScores, 
  computeBranchCompatibility 
} = require("./providers/benchmarks");

// Category Classifier
function autoClassifyProductToCategory(item) {
  if (item.category && isValidCategory(item.category)) {
    return item.category;
  }

  const text = [
    item.name,
    item.brand,
    item.cpu,
    item.graphics,
    item.screen,
    ...(item.idealFor || []),
    ...(item.vibeKeywords || []),
  ].join(" ").toLowerCase();

  if (/macbook|laptop|zenbook|thinkpad|blade|legion|xps|vivobook|gram|spectre|notebook|alienware m18|rog strix/.test(text)) {
    return "Laptops";
  }
  if (/iphone|galaxy s|galaxy z|pixel|phone|smartphone|oneplus|xiaomi|xperia|rog phone/.test(text)) {
    return "Smartphones";
  }
  if (/ipad|galaxy tab|surface pro|tablet|kindle|stylus/.test(text)) {
    return "Tablets";
  }
  if (/airpods|wh-1000|headphones|buds|iem|earbuds|bose|sennheiser|soundstage|transducer|audio|spatial/.test(text)) {
    return "Audio";
  }
  if (/geforce|radeon|rtx|desktop|gpu|tower|pc build|gaming pc|intel core i9|ryzen 9|blackwell|5090/.test(text)) {
    return "PC & GPUs";
  }
  if (/playstation|ps5|xbox|steam deck|rog ally|switch|console|handheld|vr|quest|vision pro/.test(text)) {
    return "Consoles & Handhelds";
  }
  if (/apple watch|galaxy watch|garmin|smartwatch|wearable|fitness band|epix|fenix/.test(text)) {
    return "Wearables";
  }
  if (/monitor|ultrawide|qd-oled|display|curved screen|4k 240hz|studio display|ultragear/.test(text)) {
    return "Monitors";
  }
  return "PC & GPUs";
}

function isValidCategory(cat) {
  const valid = [
    "Laptops",
    "Smartphones",
    "Tablets",
    "Audio",
    "PC & GPUs",
    "Consoles & Handhelds",
    "Wearables",
    "Monitors"
  ];
  return valid.includes(cat);
}

function normalizeName(name = "") {
  return name
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]/g, "");
}

async function runMultiApiSync() {
  console.log("===================================================================");
  console.log("⚡ TechSwipe 15-Day Multi-API Market Synchronization Worker");
  console.log("===================================================================");
  console.log(`🕒 Timestamp: ${new Date().toISOString()}`);

  let catalog = [];
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    catalog = JSON.parse(raw);
    console.log(`📦 Loaded current catalog: ${catalog.length} items from electronicsData.json`);
  } catch (err) {
    console.error("❌ Error reading electronicsData.json:", err);
    process.exit(1);
  }

  // Provider Ingestion
  console.log("\n📡 Polling Multi-API Providers concurrently...");
  const [bestBuyResult, gsmArenaResult] = await Promise.allSettled([
    fetchBestBuyProducts(),
    fetchGsmArenaDevices()
  ]);

  const bestBuyProducts = bestBuyResult.status === "fulfilled" ? bestBuyResult.value : [];
  const gsmArenaProducts = gsmArenaResult.status === "fulfilled" ? gsmArenaResult.value : [];

  console.log(`   ├─ Global Market Feed: Loaded ${EXTENDED_MARKET_CATALOG.length} models`);
  console.log(`   ├─ Best Buy Provider: Retrieved ${bestBuyProducts.length} items`);
  console.log(`   ├─ GSMArena Provider: Retrieved ${gsmArenaProducts.length} items`);
  console.log(`   ├─ Open Icecat Provider: Blueprint registry active`);
  console.log(`   └─ Benchmark Engine: Tier 1–5 scoring active`);

  const incomingPool = [
    ...EXTENDED_MARKET_CATALOG,
    ...bestBuyProducts,
    ...gsmArenaProducts
  ];
  const existingNames = new Set(catalog.map(i => normalizeName(i.name)));
  let nextId = catalog.reduce((max, i) => Math.max(max, i.id || 0), 0) + 1;
  let addedCount = 0;

  incomingPool
    .filter(incoming => incoming && incoming.name)
    .forEach(incoming => {
    const norm = normalizeName(incoming.name);
    if (!existingNames.has(norm)) {
      const category = autoClassifyProductToCategory(incoming);
      const blueprint = fetchIcecatBlueprint(incoming.name, incoming.brand);
      const scores = incoming.scores || calculateScores(incoming);
      const branches = computeBranchCompatibility(incoming);

      const enrichedProduct = {
        ...incoming,
        id: nextId++,
        category: category,
        scores: scores,
        engineeringBranches: branches,
        chassisBlueprint: blueprint
      };

      catalog.push(enrichedProduct);
      existingNames.add(norm);
      addedCount++;
      console.log(`   ✨ [NEW] Added: "${enrichedProduct.name}" [${category}] (ID: ${enrichedProduct.id})`);
    }
  });

  // Category counts summary
  const summary = {};
  catalog.forEach(item => {
    summary[item.category] = (summary[item.category] || 0) + 1;
  });

  if (addedCount > 0) {
    const tmpFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(catalog, null, 2), "utf-8");
    fs.renameSync(tmpFile, DATA_FILE);
    console.log(`\n🎉 [Sync Complete] Added ${addedCount} new models to electronicsData.json`);
  } else {
    console.log("\n✨ [Sync Complete] Catalog is up to date with all multi-API providers.");
  }

  console.log(`📊 Catalog Totals: ${catalog.length} products across ${Object.keys(summary).length} categories:`);
  console.table(summary);
  console.log("===================================================================\n");
}

if (require.main === module) {
  runMultiApiSync().catch(err => {
    console.error("Fatal sync failure:", err);
    process.exit(1);
  });
}

module.exports = { runMultiApiSync };
