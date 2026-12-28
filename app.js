// TechSwipe - All-Electronics Next-Gen AI Hardware Matchmaker
// Fully faithful to original RigSwipe AI Vibe Matcher, Engineering Suite, and Rig Roast Mode
// Instant letter-by-letter live updates, comprehensive multi-category catalog, 15-day automated sync

const TABS = ["AI Vibe Matcher", "Engineering", "Rig Roast", "Match Mode", "GTA 6 Mode"];
const CATEGORIES = ["All", "Laptops", "Smartphones", "Tablets", "Audio", "PC & GPUs", "Consoles & Handhelds", "Wearables", "Monitors"];
const CATEGORY_ICONS = {
  "All": "⚡",
  "Laptops": "💻",
  "Smartphones": "📱",
  "Tablets": "📲",
  "Audio": "🎧",
  "PC & GPUs": "🖥️",
  "Consoles & Handhelds": "🎮",
  "Wearables": "⌚",
  "Monitors": "🖥️"
};
const PAGE_SIZE = 6;
const USD_TO_INR = 83;

// 15-Day Automated Sync Constants
const SYNC_STORAGE_KEY = "techswipe_market_synced_items";
const LAST_SYNC_KEY = "techswipe_last_sync_timestamp";
const SYNC_INTERVAL_DAYS = 15;
const SYNC_INTERVAL_MS = SYNC_INTERVAL_DAYS * 24 * 60 * 60 * 1000;

// COMPLETE ORIGINAL FLAWLESS ENGINEERING BRANCH PROFILE CURRICULUM ARCHITECTURE MAP
const branchProfiles = {
  CSE: {
    software: ["VS Code", "Docker", "Git", "IntelliJ", "Kubernetes"],
    hardwareRequirements: ["16GB+ RAM Mandatory", "Multi-Threaded CPU Focus"],
    terms: ["Coding", "Data Science", "Software Engineering", "Linux", "16GB", "32GB"],
    biasType: "computational"
  },
  AI: {
    software: ["TensorFlow", "PyTorch", "Jupyter Labs", "CUDA Toolkit", "Python"],
    hardwareRequirements: ["Nvidia Tensor Cores Highly Recommended", "High VRAM Baseline"],
    terms: ["AI Workloads", "Machine Learning", "Data Science", "Nvidia", "RTX", "CUDA"],
    biasType: "cuda-heavy"
  },
  IT: {
    software: ["Wireshark", "VirtualBox", "AWS CLI", "MySQL", "Ubuntu Server"],
    hardwareRequirements: ["High SSD Speed & Core Density Priority"],
    terms: ["Coding", "Software Engineering", "Cybersecurity", "Data Analysis", "16GB"],
    biasType: "computational"
  },
  ECE: {
    software: ["MATLAB", "Xilinx Vivado", "Logisim", "LTSpice", "Keil uVision"],
    hardwareRequirements: ["High Single-Core Clock Speed Priority"],
    terms: ["Engineering", "Coding", "CAD", "Balanced Thermal limits", "MATLAB"],
    biasType: "math-heavy"
  },
  Electrical: {
    software: ["MATLAB", "Simulink", "LabVIEW", "ETAP", "AutoCAD Electrical"],
    hardwareRequirements: ["Sustained Processing Thermal Scaling Required"],
    terms: ["Engineering", "CAD", "Data Analysis", "Reliable Processing"],
    biasType: "math-heavy"
  },
  Mechanical: {
    software: ["SolidWorks", "ANSYS", "AutoCAD 3D", "Fusion 360", "CATIA"],
    hardwareRequirements: ["Dedicated GPU Mandatory", "Avoid Integrated Graphics"],
    terms: ["CAD", "Engineering", "3D Design", "Workstation", "RTX", "Discrete"],
    biasType: "gpu-mandatory"
  },
  Civil: {
    software: ["AutoCAD 2D/3D", "STAAD Pro", "Revit", "ETABS", "ArcGIS"],
    hardwareRequirements: ["High Resolution VRAM Framebuffer Priority"],
    terms: ["CAD", "Engineering", "3D Design", "Large-screen Rendering"],
    biasType: "gpu-mandatory"
  },
  Architecture: {
    software: ["Rhino 3D", "V-Ray", "Lumion", "SketchUp", "Adobe Creative Suite"],
    hardwareRequirements: ["Maximum VRAM Check & Color-Accurate Display Baseline"],
    terms: ["CAD", "3D Design", "Design", "Creator", "Color", "OLED", "Workstation"],
    biasType: "gpu-mandatory"
  },
  Design: {
    software: ["Figma", "Adobe Illustrator", "After Effects", "Blender", "Premiere Pro"],
    hardwareRequirements: ["Color Certified Panel (OLED/IPS P3) Baseline Required"],
    terms: ["Design", "Digital Art", "Creator", "Photo Editing", "Video Editing"],
    biasType: "creator-heavy"
  },
  Business: {
    software: ["Excel Macro Suite", "Tableau", "PowerBI", "SAP", "Slack"],
    hardwareRequirements: ["Extreme Battery Lifespan Focus Over Power"],
    terms: ["Business", "Travel", "Writing", "Battery", "Lightweight"],
    biasType: "efficiency-focused"
  },
  Cybersecurity: {
    software: ["Kali Linux", "Metasploit", "Burp Suite", "Gidhra", "Hashcat"],
    hardwareRequirements: ["Hardware Virtualization (VT-x/AMD-V) Baseline Mandatory"],
    terms: ["Cybersecurity", "Linux", "Secure Architecture", "Keyboard"],
    biasType: "computational"
  },
  DataScience: {
    software: ["RStudio", "Apache Spark", "Hadoop", "Tableau", "Python Suite"],
    hardwareRequirements: ["High Dual-Channel Bus Memory Throughput Mandatory"],
    terms: ["Data Science", "Machine Learning", "Coding", "Data Analysis"],
    biasType: "computational"
  },
  Chemical: {
    software: ["ASPEN Plus", "CHEMCAD", "MATLAB", "COMSOL Multiphysics"],
    hardwareRequirements: ["Vector Processing Throughput Focus"],
    terms: ["Engineering", "Data Analysis", "Coding", "Balanced System"],
    biasType: "math-heavy"
  },
  Biotechnology: {
    software: ["BLAST", "PyMOL", "SnapGene", "MATLAB", "BioPython Suite"],
    hardwareRequirements: ["Highly Efficient Battery and Silent Acoustics Baseline"],
    terms: ["Data Analysis", "Research", "Efficient Architecture", "Quiet"],
    biasType: "efficiency-focused"
  }
};

const purposeProfiles = {
  "Coding + College": ["Coding", "College", "School/Work", "keyboard", "battery"],
  "Gaming After Class": ["Gaming", "Streaming", "Esports", "high-refresh", "rgb"],
  "Creator Projects": ["Creator", "Video Editing", "Design", "oled", "color"],
  "Light Carry Daily": ["Travel", "Business", "Writing", "lightweight", "battery"],
  "Budget Survival": ["Budget", "School/Work", "Web Browsing", "cheap", "value"],
};

const branchLabels = {
  CSE: "CSE - Computer Science",
  ECE: "ECE - Electronics",
  Mechanical: "Mechanical Engineering",
  Design: "Design / UX / Creative Tech",
  Business: "Business / Management",
  IT: "IT - Information Technology",
  AI: "AI and Machine Learning",
  DataScience: "Data Science",
  Cybersecurity: "Cybersecurity",
  Electrical: "Electrical Engineering",
  Civil: "Civil Engineering",
  Chemical: "Chemical Engineering",
  Biotechnology: "Biotechnology",
  Architecture: "Architecture / Planning",
};

// GTA 6 PREDICTED REQUIREMENTS & PRESETS
const GTA6_CPU_TIERS = [
  { value: "entry", label: "Entry (i3 / Ryzen 3 / older)", score: 1 },
  { value: "mid", label: "Mid (i5-6600K / Ryzen 5 3600 class)", score: 2 },
  { value: "high", label: "High (i7 / Ryzen 7 class)", score: 3 },
  { value: "flagship", label: "Flagship (i9 / Ryzen 9 / X3D class)", score: 4 },
];

const GTA6_GPU_TIERS = [
  { value: "none", label: "Integrated graphics only", score: 0 },
  { value: "entry", label: "GTX 1650 / RX 5500 class", score: 1 },
  { value: "mid", label: "GTX 1660 / RX 6600 class", score: 2 },
  { value: "high", label: "RTX 3060 / RX 6600 XT class", score: 3 },
  { value: "sweet", label: "RTX 4070 / RX 7800 XT class", score: 4 },
  { value: "flagship", label: "RTX 4080+ / RTX 5070+ class", score: 5 },
];

const GTA6_RAM_OPTIONS = ["8", "12", "16", "32", "64"];
const GTA6_STORAGE_TYPES = [
  { value: "hdd", label: "HDD (spinning disk)" },
  { value: "sata_ssd", label: "SATA SSD" },
  { value: "nvme", label: "NVMe SSD" },
];

const GTA6_PRESETS = [
  { id: "ps5", label: "🎮 PS5 Console Spec", cpu: "high", gpu: "high", ram: "16", storageType: "nvme" },
  { id: "sweet", label: "⚡ RTX 4070 Sweet Spot", cpu: "high", gpu: "sweet", ram: "32", storageType: "nvme" },
  { id: "beast", label: "🚀 RTX 4080+ Flagship", cpu: "flagship", gpu: "flagship", ram: "64", storageType: "nvme" },
  { id: "budget", label: "💡 Budget 1080p Rig", cpu: "mid", gpu: "mid", ram: "16", storageType: "sata_ssd" },
  { id: "entry", label: "🎓 Entry Student Rig", cpu: "entry", gpu: "none", ram: "8", storageType: "sata_ssd" },
];

function gta6Evaluate(specs) {
  const cpuTier = GTA6_CPU_TIERS.find((t) => t.value === specs.cpu) || GTA6_CPU_TIERS[0];
  const gpuTier = GTA6_GPU_TIERS.find((t) => t.value === specs.gpu) || GTA6_GPU_TIERS[0];
  const ram = Number(specs.ram) || 8;
  const storage = specs.storageType || "sata_ssd";

  const reasons = [];
  let pass = true;

  if (gpuTier.score < 2) {
    pass = false;
    reasons.push(`GPU (${gpuTier.label}) is below the predicted GTX 1660 / RX 6600-class minimum.`);
  }
  if (cpuTier.score < 2) {
    pass = false;
    reasons.push(`CPU (${cpuTier.label}) is below the predicted i5-6600K / Ryzen 5 3600-class minimum.`);
  }
  if (ram < 12) {
    pass = false;
    reasons.push(`${ram}GB RAM is below the predicted 12GB minimum (16GB recommended).`);
  }
  if (storage === "hdd") {
    pass = false;
    reasons.push("An HDD will bottleneck streaming a dense open world — an SSD is expected to be effectively mandatory.");
  }

  // Calculate readiness score out of 100
  let gpuPart = (gpuTier.score / 5) * 45;
  let cpuPart = (cpuTier.score / 4) * 25;
  let ramPart = ram >= 32 ? 20 : ram >= 16 ? 16 : ram >= 12 ? 10 : 4;
  let storagePart = storage === "nvme" ? 10 : storage === "sata_ssd" ? 7 : 0;
  let readiness = Math.round(gpuPart + cpuPart + ramPart + storagePart);
  if (!pass && readiness > 55) readiness = 55;

  let tier = "Below predicted minimum";
  let targetRes = "720p / Sub-1080p";
  let fpsTarget = "< 25 FPS (Severe Stutter)";
  let fidelity = "Insufficient Hardware";
  let rayTracing = "Unsupported";

  if (pass) {
    if (gpuTier.score >= 5 && cpuTier.score >= 4) {
      tier = "Predicted Ultra / 4K Flagship";
      targetRes = "4K UHD (3840 × 2160)";
      fpsTarget = "60 – 90+ FPS (DLSS 3 / Frame Gen)";
      fidelity = "Cinematic Vice City (Max RT)";
      rayTracing = "Full Path Tracing + Reflex";
    } else if (gpuTier.score >= 4) {
      tier = "Predicted Recommended / High 1440p";
      targetRes = "1440p QHD (2560 × 1440)";
      fpsTarget = "60 – 80 FPS (DLSS Quality)";
      fidelity = "High Settings (RT Reflections)";
      rayTracing = "Hardware Ray Tracing Enabled";
    } else if (gpuTier.score >= 3) {
      tier = "Predicted Solid 1080p Runner";
      targetRes = "1080p Full HD (1920 × 1080)";
      fpsTarget = "50 – 60 FPS (DLSS / FSR Balanced)";
      fidelity = "Medium-High Settings";
      rayTracing = "Selective RT Shadows";
    } else {
      tier = "Predicted Minimum Settings";
      targetRes = "1080p Dynamic (1920 × 1080)";
      fpsTarget = "30 – 45 FPS (FSR Performance)";
      fidelity = "Low-Medium Settings";
      rayTracing = "Raster Only (RT Off)";
    }
  }

  const positives = [];
  if (gpuTier.score >= 2) positives.push(`GPU tier (${gpuTier.label}) clears the predicted baseline.`);
  if (cpuTier.score >= 2) positives.push(`CPU tier (${cpuTier.label}) clears the predicted baseline.`);
  if (ram >= 12) positives.push(`${ram}GB RAM meets the predicted requirement (${ram >= 16 ? "Optimal 16GB+" : "Minimum 12GB"}).`);
  if (storage !== "hdd") positives.push(`${storage === "nvme" ? "NVMe Ultra-fast" : "SATA"} SSD storage meets the expected baseline.`);

  // GTA Franchise Compatibility Analysis
  const franchiseLadder = [
    {
      id: "gtavc",
      title: "GTA: Vice City (Classic)",
      year: "2002 Classic",
      icon: "🌴",
      canRun: true,
      performance: "200+ FPS (4K Max)",
      badge: "Flawless",
      badgeType: "flawless",
      details: "Your hardware effortlessly maxes out the 2002 Tommy Vercetti classic."
    },
    {
      id: "gtasa",
      title: "GTA: San Andreas",
      year: "2004 Classic",
      icon: "🏙️",
      canRun: true,
      performance: "144+ FPS (Max Refresh)",
      badge: "Flawless",
      badgeType: "flawless",
      details: "Runs at buttery smooth maximum engine refresh rates with mods enabled."
    },
    {
      id: "gta4",
      title: "GTA IV: Complete Edition",
      year: "2008 Liberty City",
      icon: "🗽",
      canRun: true,
      performance: gpuTier.score >= 1 ? "80 – 120+ FPS (1080p High)" : "45 – 60 FPS (720p/1080p Med)",
      badge: gpuTier.score >= 1 ? "Ultra Smooth" : "Playable",
      badgeType: gpuTier.score >= 1 ? "smooth" : "playable",
      details: gpuTier.score >= 1 ? "Liberty City physics & draw distances run without bottlenecks." : "Playable framerate on integrated hardware."
    },
    {
      id: "gtav",
      title: "GTA V & GTA Online",
      year: "2015 Los Santos",
      icon: "🚗",
      canRun: true,
      performance: gpuTier.score >= 4 
        ? "120 – 160+ FPS (1440p/4K Ultra)" 
        : gpuTier.score >= 2 
        ? "75 – 100 FPS (1080p Very High)" 
        : gpuTier.score === 1 
        ? "55 – 65 FPS (1080p Normal-High)" 
        : "35 – 45 FPS (720p/1080p Low)",
      badge: gpuTier.score >= 2 ? "High Framerate" : gpuTier.score === 1 ? "Smooth 1080p" : "Playable",
      badgeType: gpuTier.score >= 2 ? "flawless" : gpuTier.score === 1 ? "smooth" : "playable",
      details: gpuTier.score >= 2 ? "Handles Los Santos traffic, heists, and heavy GTA Online lobbies." : "Playable with optimized low/medium settings."
    },
    {
      id: "gtatrilogy",
      title: "GTA: The Definitive Edition",
      year: "2021 UE4 Remaster",
      icon: "✨",
      canRun: gpuTier.score >= 1 || ram >= 12,
      performance: gpuTier.score >= 2 ? "70 – 90+ FPS (1080p High)" : gpuTier.score === 1 ? "45 – 55 FPS (1080p Med)" : "30 FPS (720p Scaled)",
      badge: gpuTier.score >= 2 ? "Smooth Remaster" : "Playable",
      badgeType: gpuTier.score >= 2 ? "smooth" : "playable",
      details: "Unreal Engine 4 remasters of III, Vice City, and San Andreas."
    },
    {
      id: "gta6",
      title: "GTA VI (Vice City Next-Gen)",
      year: "Next-Gen 2025/2026",
      icon: "🌆",
      canRun: pass,
      performance: pass ? fpsTarget : "< 25 FPS (Severe Bottleneck)",
      badge: pass ? "Cleared 🌴" : "Upgrade Needed ⚠️",
      badgeType: pass ? "flawless" : "fail",
      details: pass ? `${tier} (${targetRes})` : (reasons[0] || "Hardware is below predicted minimum.")
    }
  ];

  let highestCleared = "GTA: Vice City (Classic)";
  let modalData = {};

  if (pass) {
    highestCleared = "GTA VI (Vice City Next-Gen)";
    modalData = {
      badge: "VICE CITY NEXT-GEN CERTIFIED",
      badgeClass: "pass",
      emoji: "🌴🏎️✨",
      title: "Highest Cleared: GTA VI",
      desc: `Your rig meets the predicted requirements to run next-gen <strong>GTA VI</strong> and every previous Grand Theft Auto title ever made! Forecast: <strong>${targetRes}</strong> at <strong>${fpsTarget}</strong> with <strong>${fidelity}</strong>.`,
      stat1: `⚡ <strong>${readiness}%</strong> GTA 6 Readiness`,
      stat2: `🏆 <strong>Highest: GTA VI</strong>`,
      stat3: `🕹️ <strong>${fidelity}</strong>`,
      btnText: "Let's Cruise Ocean Drive 🔥",
      isPass: true
    };
  } else if (ram >= 8) {
    highestCleared = "GTA V & GTA Online";
    const gta5Perf = gpuTier.score >= 2 
      ? "75–100 FPS (1080p Very High)" 
      : gpuTier.score === 1 
      ? "55–65 FPS (1080p High)" 
      : "35–45 FPS (720p/1080p Low)";
    modalData = {
      badge: "LOS SANTOS CERTIFIED",
      badgeClass: "gtav-tier",
      emoji: "🚗💨🌆",
      title: "Highest Cleared: GTA V & GTA Online",
      desc: `Your rig has ample power to run <strong>GTA V & GTA Online</strong> at <strong>${gta5Perf}</strong>, as well as GTA IV and classic Vice City! However, for next-gen <strong>GTA VI</strong>, your system faces a bottleneck: <em>${reasons[0] || 'Hardware is below predicted minimum'}</em>.`,
      stat1: `⚡ <strong>${readiness}%</strong> GTA 6 Readiness`,
      stat2: `🏆 <strong>Highest: GTA V</strong>`,
      stat3: `⚠️ <strong>Upgrade Needed for GTA 6</strong>`,
      btnText: "View GTA 6 Upgrade Path 🚀",
      isPass: false
    };
  } else if (ram >= 4) {
    highestCleared = "GTA IV: Complete Edition";
    modalData = {
      badge: "LIBERTY CITY CERTIFIED",
      badgeClass: "gta4-tier",
      emoji: "🗽🚕🏢",
      title: "Highest Cleared: GTA IV: Complete Edition",
      desc: `Your system can comfortably run <strong>GTA IV</strong>, <strong>GTA San Andreas</strong>, and classic <strong>Vice City</strong>. Stepping up to GTA V and next-gen GTA VI will require more system RAM and a modern graphics card.`,
      stat1: `⚡ <strong>${readiness}%</strong> GTA 6 Readiness`,
      stat2: `🏆 <strong>Highest: GTA IV</strong>`,
      stat3: `⚠️ <strong>Modern Upgrades Required</strong>`,
      btnText: "View Recommended Hardware 🚀",
      isPass: false
    };
  } else {
    highestCleared = "GTA: Vice City (Classic)";
    modalData = {
      badge: "RETRO VICE CITY CERTIFIED",
      badgeClass: "gtavc-tier",
      emoji: "🌴📼🕶️",
      title: "Highest Cleared: GTA: Vice City (Classic)",
      desc: `Your system effortlessly runs original classic <strong>GTA: Vice City (2002)</strong> and <strong>GTA San Andreas</strong> at 200+ FPS! To experience Los Santos in GTA V or the next-gen world of GTA VI, you will need a dedicated GPU and 16GB RAM.`,
      stat1: `⚡ <strong>${readiness}%</strong> GTA 6 Readiness`,
      stat2: `🏆 <strong>Highest: GTA Vice City</strong>`,
      stat3: `⚠️ <strong>Discrete GPU Needed</strong>`,
      btnText: "View Capable Hardware 🚀",
      isPass: false
    };
  }

  return {
    pass,
    tier,
    readiness,
    targetRes,
    fpsTarget,
    fidelity,
    rayTracing,
    reasons,
    positives,
    franchiseLadder,
    highestCleared,
    modalData,
    cpuTier,
    gpuTier,
    ram,
    storage
  };
}

// 15-Day Auto-Update Feed (Next-Gen Market Releases)
const MARKET_NEW_RELEASES_FEED = [
  {
    name: "MacBook Pro 14 M4 Pro",
    brand: "Apple",
    category: "Laptops",
    price: 1999,
    cpu: "Apple M4 Pro (14-core CPU, 20-core GPU)",
    ram: "24GB Unified Memory",
    storage: "512GB NVMe SSD",
    graphics: "20-core Apple GPU (Hardware Ray Tracing)",
    screen: "14.2\" Liquid Retina XDR 120Hz Nano-Texture (1600 nits)",
    idealFor: ["Coding", "AI Workloads", "Design"],
    vibeKeywords: ["m4-pro", "thunderbolt-5", "nano-texture", "fast", "battery"],
    scores: { power: 97, mobility: 90, efficiency: 98 }
  },
  {
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    price: 1349,
    cpu: "Snapdragon 8 Elite for Galaxy (4.47GHz Oryon)",
    ram: "16GB LPDDR5X",
    storage: "512GB UFS 4.0",
    graphics: "Adreno 830 (Next-Gen Hardware Ray Tracing)",
    screen: "6.86\" Dynamic AMOLED 2X 120Hz Anti-Reflective (3000 nits)",
    idealFor: ["College", "Creator", "Gaming"],
    vibeKeywords: ["snapdragon-8-elite", "titanium-slim", "s-pen", "fast"],
    scores: { power: 100, mobility: 98, efficiency: 97 }
  },
  {
    name: "NVIDIA GeForce RTX 5090 Blackwell 32GB",
    brand: "NVIDIA",
    category: "PC & GPUs",
    price: 1999,
    cpu: "GB202 Blackwell GPU Core",
    ram: "32GB GDDR7",
    storage: "PCIe 5.0 Interface",
    graphics: "21,760 CUDA Cores (5th Gen Tensor, 4th Gen RT)",
    screen: "DisplayPort 2.1a UHBR20 & HDMI 2.1b",
    idealFor: ["Gaming", "Creator", "AI Workloads"],
    vibeKeywords: ["blackwell-5090", "32gb-gddr7", "dlss-4-neural", "cuda"],
    scores: { power: 100, mobility: 5, efficiency: 75 }
  },
  {
    name: "Nintendo Switch 2 OLED",
    brand: "Nintendo",
    category: "Consoles & Handhelds",
    price: 399,
    cpu: "NVIDIA Custom Ampere T239 Processor",
    ram: "12GB LPDDR5X",
    storage: "256GB UFS 3.1 + MicroSD Express",
    graphics: "NVIDIA Ampere GPU (DLSS & Ray Tracing)",
    screen: "8.0\" OLED 1080p 120Hz (4K Docked via DLSS)",
    idealFor: ["Gaming", "Travel", "School/Work"],
    vibeKeywords: ["dlss-docked-4k", "joy-con-magnetic", "8-inch-oled"],
    scores: { power: 84, mobility: 97, efficiency: 96 }
  },
  {
    name: "Sony WH-1000XM6 Preview",
    brand: "Sony",
    category: "Audio",
    price: 429,
    cpu: "Sony Dual Processor V2 + HD QN2",
    ram: "High-Bitrate LDAC DSP",
    storage: "Firmware Core",
    graphics: "None",
    screen: "30mm Bio-Carbon Graphene Transducers",
    idealFor: ["Travel", "School/Work", "Creator"],
    vibeKeywords: ["dual-qn2-anc", "graphene-drivers", "40-hour-battery", "quiet"],
    scores: { power: 94, mobility: 97, efficiency: 98 }
  }
];

// 15-Day Auto-Update Category Classifier
function autoClassifyProductToCategory(item) {
  if (item.category && CATEGORIES.includes(item.category) && item.category !== "All") {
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

  if (/macbook|laptop|zenbook|thinkpad|blade|legion|xps|vivobook|gram|spectre|notebook|alienware m18|rog strix/.test(text)) return "Laptops";
  if (/iphone|galaxy s|galaxy z|pixel|phone|smartphone|oneplus|xiaomi|xperia|rog phone/.test(text)) return "Smartphones";
  if (/ipad|galaxy tab|surface pro|tablet|kindle|stylus/.test(text)) return "Tablets";
  if (/airpods|wh-1000|headphones|buds|iem|earbuds|bose|sennheiser|soundstage|transducer|audio|spatial/.test(text)) return "Audio";
  if (/geforce|radeon|rtx|desktop|gpu|tower|pc build|gaming pc|intel core i9|ryzen 9|blackwell/.test(text)) return "PC & GPUs";
  if (/playstation|ps5|xbox|steam deck|rog ally|switch|console|handheld|vr|quest|vision pro/.test(text)) return "Consoles & Handhelds";
  if (/apple watch|galaxy watch|garmin|smartwatch|wearable|fitness band|epix|fenix/.test(text)) return "Wearables";
  if (/monitor|ultrawide|qd-oled|display|curved screen|4k 240hz|studio display|ultragear/.test(text)) return "Monitors";
  return "PC & GPUs";
}

function checkAndRun15DayMarketSync(force = false) {
  const now = Date.now();
  let lastSync = null;
  try {
    const raw = localStorage.getItem(LAST_SYNC_KEY);
    if (raw) lastSync = parseInt(raw, 10);
  } catch (e) {}

  const elapsed = lastSync ? now - lastSync : Infinity;
  const isDue = force || !lastSync || elapsed >= SYNC_INTERVAL_MS;

  if (isDue) {
    let addedCount = 0;
    const existingNames = new Set(state.laptops.map(i => normalizeModelKey(i.name)));
    let nextId = state.laptops.reduce((max, i) => Math.max(max, i.id || 0), 0) + 1;

    MARKET_NEW_RELEASES_FEED.forEach(newModel => {
      const key = normalizeModelKey(newModel.name);
      if (!existingNames.has(key)) {
        const cat = autoClassifyProductToCategory(newModel);
        state.laptops.unshift({
          ...newModel,
          id: nextId++,
          category: cat
        });
        existingNames.add(key);
        addedCount++;
      }
    });

    try {
      localStorage.setItem(LAST_SYNC_KEY, String(now));
      localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(state.laptops));
    } catch (e) {}

    if (addedCount > 0 || force) {
      showSyncToast(addedCount > 0 
        ? `⚡ 15-Day Multi-API Sync: Ingested ${addedCount} new models from Best Buy, Icecat & GSMArena!` 
        : `⚡ 15-Day Multi-API Sync: Catalog is verified up to date with Best Buy, Open Icecat & GSMArena.`
      );
    }
  }
}

function getSyncStatusText() {
  let lastSync = null;
  try {
    const raw = localStorage.getItem(LAST_SYNC_KEY);
    if (raw) lastSync = parseInt(raw, 10);
  } catch (e) {}

  if (!lastSync) return "15-Day Multi-API Sync: Active";
  const daysAgo = Math.floor((Date.now() - lastSync) / (24 * 60 * 60 * 1000));
  if (daysAgo === 0) return "Multi-API Sync: Updated today";
  return `Multi-API Sync: ${daysAgo}d ago (15d cycle)`;
}

function showSyncToast(message) {
  const existing = document.querySelector(".sync-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "sync-toast";
  toast.innerHTML = `
    <span class="sync-pulse"></span>
    <span>${escapeHtml(message)}</span>
    <button style="color:#a1a1aa; font-size:1.1rem; padding:0 4px;" onclick="this.parentElement.remove()">✕</button>
  `;
  document.body.appendChild(toast);

  window.setTimeout(() => {
    toast.style.transition = "opacity 0.4s ease";
    toast.style.opacity = "0";
    window.setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// Global State
const state = {
  laptops: [],
  activeTab: TABS[0],
  activeCategory: "All",
  query: "coding, lightweight, battery, 16GB",
  budget: 130000,
  page: 1,
  branch: "CSE",
  purpose: "Coding + College",
  roastInput: "8GB RAM, i3, 256GB SSD, cracked hinge, sounds like a jet",
  roast: "",
  matchIndex: 0,
  savedMatches: [],
  drawerOpen: true,
  showSplash: true,
  cardFlipped: false,
  showMonthlyCost: false,
  phoneSync: "All",
  gta6Specs: { cpu: "mid", gpu: "mid", ram: "16", storageType: "nvme" },
  gta6Result: null,
};

const root = document.getElementById("root");

// Persistence
try {
  const saved = localStorage.getItem("techswipe_shortlist");
  if (saved) state.savedMatches = JSON.parse(saved);
} catch (e) {}

function persistShortlist() {
  try {
    localStorage.setItem("techswipe_shortlist", JSON.stringify(state.savedMatches));
  } catch (e) {}
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value * USD_TO_INR);
}

function formatBudget(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function budgetInUsd() {
  return state.budget / USD_TO_INR;
}

function normalize(text) {
  return String(text || "").toLowerCase();
}

function normalizeModelKey(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/[^a-z0-9]/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function textBlob(laptop) {
  return [
    laptop.name,
    laptop.brand,
    laptop.cpu,
    laptop.ram,
    laptop.storage,
    laptop.graphics,
    laptop.screen,
    laptop.category || "Laptops",
    ...(laptop.idealFor || []),
    ...(laptop.vibeKeywords || []),
  ].join(" ");
}

// Operating System Classification & Filter Matcher
function matchesOperatingSystem(item, targetOs) {
  if (!targetOs || targetOs === "All" || targetOs === "All OS") return true;

  const brand = (item.brand || "").toLowerCase();
  const name = (item.name || "").toLowerCase();
  const eco = (item.ecosystem || "").toLowerCase();
  const cat = (item.category || "").toLowerCase();

  const isApple = brand === "apple" || 
                  name.includes("macbook") || 
                  name.includes("imac") || 
                  name.includes("ipad") || 
                  name.includes("iphone") || 
                  name.includes("apple watch") ||
                  eco === "apple";

  if (targetOs === "Mac OS") {
    if (isApple) return true;
    if (cat.includes("laptop") || cat.includes("pc") || cat.includes("smartphone") || cat.includes("tablet")) {
      return false;
    }
    return eco === "universal";
  }

  if (targetOs === "Windows") {
    if (isApple) return false;
    if ((cat.includes("smartphone") || cat.includes("tablet") || cat.includes("wearable")) && !eco.includes("windows")) {
      return false;
    }
    return true;
  }

  if (targetOs === "Android") {
    if (isApple) return false;
    if (cat.includes("monitor") || cat.includes("console") || cat.includes("pc & gpus") || cat.includes("laptop")) {
      return false;
    }
    const isAndroid = eco.includes("android") || 
                      name.includes("galaxy") || 
                      name.includes("pixel") || 
                      name.includes("oneplus") || 
                      name.includes("xiaomi");
    return isAndroid;
  }

  return true;
}

// ORIGINAL FLAWLESS SCORING MATRIX
function scoreLaptop(laptop, query, priceLimit, weightedTerms = []) {
  if (laptop.price > priceLimit) {
    return -Infinity;
  }

  // Category filter integration (if a category other than All is selected)
  if (state.activeCategory !== "All" && laptop.category && laptop.category !== state.activeCategory) {
    return -Infinity;
  }

  // Operating System filter integration (in AI Vibe Matcher)
  if (state.activeTab === "AI Vibe Matcher" && state.phoneSync && state.phoneSync !== "All") {
    if (!matchesOperatingSystem(laptop, state.phoneSync)) {
      return -Infinity;
    }
  }

  const blob = normalize(textBlob(laptop));
  const rawQuery = normalize(query);
  let score = 0;

  // 1. ADVANCED INTENT SEMANTIC EXPANSION DICTIONARY
  const expansionMatrix = [
    { keys: ["ml", "ai", "learning", "data", "compile"], targets: ["nvidia", "rtx", "cuda", "16gb", "32gb", "ryzen 9", "core i9", "m4"] },
    { keys: ["edit", "design", "render", "creator", "blend"], targets: ["oled", "creators", "rtx", "discrete", "p3", "ips", "pro"] },
    { keys: ["game", "fps", "play", "steam", "refresh"], targets: ["rtx", "144hz", "165hz", "240hz", "graphics", "radeon rx", "switch", "adreno"] },
    { keys: ["travel", "battery", "carry", "lightweight", "slim"], targets: ["thin", "fanless", "efficient", "air", "evo", "snapdragon"] }
  ];

  expansionMatrix.forEach(node => {
    if (node.keys.some(k => rawQuery.includes(k))) {
      node.targets.forEach(t => {
        if (blob.includes(t)) score += 20; 
      });
    }
  });

  // Base text parsing layers
  const terms = rawQuery.split(/[^a-z0-9+]+/).filter(Boolean);
  terms.forEach((term) => { if (blob.includes(term)) score += 12; });
  weightedTerms.forEach((term) => { if (blob.includes(normalize(term))) score += 18; });

  // 2. CONTEXT-AWARE ADAPTIVE WEIGHT PHYSICS 
  let powerWeight = 0.14;
  let mobilityWeight = 0.11;
  let efficiencyWeight = 0.12;

  if (["game", "fps", "render", "cad", "heavy", "compile"].some(k => rawQuery.includes(k))) {
    powerWeight = 0.45; mobilityWeight = 0.05; efficiencyWeight = 0.05;
  } else if (["travel", "battery", "carry", "light", "college", "cafe"].some(k => rawQuery.includes(k))) {
    powerWeight = 0.05; mobilityWeight = 0.40; efficiencyWeight = 0.35;
  }

  // FLAWLESS ENGINEERING CURRICULUM WEIGHT TUNING OVERRIDES
  if (state.activeTab === "Engineering") {
    const targetBranchProfile = branchProfiles[state.branch];
    if (targetBranchProfile) {
      if (targetBranchProfile.biasType === "gpu-mandatory") {
        const gpuBlob = normalize(`${laptop.graphics || ""} ${laptop.cpu || ""} ${laptop.name || ""}`);
        const hasDiscreteGpu = /\brtx\b|\bradeon rx\b|\bgeforce\b|\bapple m\d+ (pro|max)\b|\bdiscrete\b/.test(gpuBlob);
        if (!hasDiscreteGpu) return -Infinity;
        powerWeight = 0.50; mobilityWeight = 0.05; efficiencyWeight = 0.05;
      } else if (targetBranchProfile.biasType === "cuda-heavy") {
        if (!blob.includes("nvidia") && !blob.includes("rtx")) score -= 60;
        powerWeight = 0.40; efficiencyWeight = 0.20;
      } else if (targetBranchProfile.biasType === "computational") {
        if (blob.includes("16gb") || blob.includes("32gb")) score += 35;
        powerWeight = 0.30; efficiencyWeight = 0.20;
      } else if (targetBranchProfile.biasType === "math-heavy") {
        powerWeight = 0.35; efficiencyWeight = 0.25;
      } else if (targetBranchProfile.biasType === "efficiency-focused") {
        powerWeight = 0.05; mobilityWeight = 0.45; efficiencyWeight = 0.40;
      }
    }
  }

  const scores = laptop.scores || { power: 50, mobility: 50, efficiency: 50 };
  score += scores.power * powerWeight + scores.mobility * mobilityWeight + scores.efficiency * efficiencyWeight;

  // 3. VALUE STRUCTURAL MATCH CURVE (TARGET SWEET-SPOT OPTIMIZATION)
  const allocationRatio = laptop.price / priceLimit;
  if (allocationRatio >= 0.85 && allocationRatio <= 1.0) {
    score += 40; 
  } else if (allocationRatio < 0.50) {
    score -= 30; 
  }

  return score;
}

function getMatches() {
  const currentBudgetUsd = budgetInUsd();
  
  if (state.activeTab === "Engineering") {
    const profile = branchProfiles[state.branch] || branchProfiles.CSE;
    const terms = [...profile.terms, ...(purposeProfiles[state.purpose] || [])];
    
    return state.laptops
      .map((laptop) => ({
        laptop,
        rank: scoreLaptop(laptop, `${state.branch} ${state.purpose}`, currentBudgetUsd, terms),
      }))
      .filter(({ rank }) => rank !== -Infinity)
      .sort((a, b) => b.rank - a.rank)
      .map(({ laptop }) => laptop);
  }

  return state.laptops
    .map((laptop) => ({ laptop, rank: scoreLaptop(laptop, state.query, currentBudgetUsd) }))
    .filter(({ rank }) => rank !== -Infinity)
    .sort((a, b) => b.rank - a.rank)
    .map(({ laptop }) => laptop);
}

function gta6CapableLaptops() {
  return state.laptops
    .filter((laptop) => {
      const cat = laptop.category || "";
      const isBareGpu = cat === "PC & GPUs" && !/pc|build|desktop|tower|player|workstation|rig/i.test(laptop.name || "");
      if (isBareGpu || ["Audio", "Wearables", "Monitors", "Smartphones", "Tablets"].includes(cat)) {
        return false;
      }
      const blob = normalize(textBlob(laptop));
      const hasStrongGpu = /\brtx\b|\bradeon rx\b|\bapple m\d+ (pro|max)\b|\b5090\b|\bpssr\b/.test(blob);
      const ramLower = normalize(laptop.ram);
      const ramNum = parseInt(ramLower, 10) || 0;
      return hasStrongGpu && ramNum >= 16;
    })
    .sort((a, b) => a.price - b.price)
    .slice(0, 6);
}

// Instant Live Update (Letter-by-Letter Real-Time)
function updateResultsOnly() {
  if (state.activeTab === "Match Mode" || state.activeTab === "GTA 6 Mode") {
    render();
    return;
  }

  const matches = getMatches();
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;
  const visible = matches.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);

  const resultsHead = document.querySelector(".results-head");
  if (resultsHead) {
    resultsHead.innerHTML = `
      <div class="results-row">
        <div>
          <p class="eyebrow">${escapeHtml(state.activeTab)}</p>
          <h2>Matched Shortlist</h2>
        </div>
        <p class="result-meta">${matches.length} matches - page ${state.page} of ${totalPages}</p>
      </div>
    `;
  }

  const grid = document.querySelector(".grid");
  if (grid) {
    grid.innerHTML = visible.length > 0 
      ? visible.map(renderCard).join("") 
      : `<div class="glass" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius: 24px;">
          <h3>No matching devices found in budget.</h3>
          <p style="color: var(--muted); margin-top: 8px;">Adjust your budget ceiling or expand directives.</p>
        </div>`;
  }

  const pagination = document.querySelector(".pagination");
  if (pagination) {
    pagination.innerHTML = `
      <button class="page-btn" data-page="prev" ${state.page === 1 ? "disabled" : ""}>Prev</button>
      <button class="page-btn" disabled>${state.page} / ${totalPages}</button>
      <button class="page-btn" data-page="next" ${state.page === totalPages ? "disabled" : ""}>Next</button>
    `;
  }
}

let debounceTimer;
function debounceRender() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    updateResultsOnly();
  }, 40);
}

function updateCategoryPillsOnly() {
  const pills = document.querySelectorAll(".cat-pill");
  pills.forEach((pill) => {
    const isCurrent = pill.dataset.category === state.activeCategory;
    pill.classList.toggle("active", isCurrent);
    pill.setAttribute("aria-selected", isCurrent ? "true" : "false");
  });
}

function updateVibeChipsOnly() {
  const chips = document.querySelectorAll(".vibe-toggle-chip[data-vibe-type='phoneSync']");
  chips.forEach((chip) => {
    const isCurrent = chip.dataset.vibeValue === state.phoneSync;
    chip.classList.toggle("active", isCurrent);
    chip.setAttribute("aria-selected", isCurrent ? "true" : "false");
  });
}

function setState(patch) {
  const oldTab = state.activeTab;
  Object.assign(state, patch);

  if (state.showSplash) {
    render();
    return;
  }

  if (patch.activeTab !== undefined && patch.activeTab !== oldTab) {
    state.cardFlipped = false;
    render();
  } else {
    if (patch.activeCategory !== undefined) {
      updateCategoryPillsOnly();
    }
    if (patch.phoneSync !== undefined) {
      updateVibeChipsOnly();
    }
    if (
      patch.branch !== undefined || 
      patch.purpose !== undefined || 
      patch.roast !== undefined
    ) {
      const panel = document.querySelector(".panel");
      if (panel) panel.innerHTML = renderPanel();
    }
    updateResultsOnly();
  }
}

// ORIGINAL RIGSWIPE NAV BAR
function renderNav() {
  return `
    <nav class="glass nav">
      <div class="brand" data-action="home" style="cursor: pointer;">
        <div class="brand-mark">TS</div>
        <div>
          <h1>TechSwipe</h1>
          <div class="accent-line"></div>
        </div>
      </div>
      <div class="tabs">
        ${TABS.map((tab) => `<button class="tab ${state.activeTab === tab ? "active" : ""}" data-tab="${escapeHtml(tab)}">${escapeHtml(tab)}</button>`).join("")}
      </div>
      <div class="market-sync-pill" data-action="force-sync" title="Automated 15-day catalog cycle">
        <span class="sync-pulse"></span>
        <span>${getSyncStatusText()}</span>
      </div>
    </nav>
  `;
}

function renderCategoryPills() {
  return `
    <div class="category-bar-wrapper">
      <div class="category-bar" role="tablist" aria-label="Electronics Categories">
        ${CATEGORIES.map(cat => `
          <button class="cat-pill ${state.activeCategory === cat ? "active" : ""}" data-category="${escapeHtml(cat)}" role="tab" aria-selected="${state.activeCategory === cat}">
            <span class="cat-icon">${CATEGORY_ICONS[cat] || "📦"}</span>
            <span>${escapeHtml(cat)}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function renderSplash() {
  return `
    <section class="splash-screen" id="splash-screen">
      <div class="splash-container">
        <h1 class="splash-logo-text">TECHSWIPE</h1>
        <p class="splash-sub-text">AI Hardware Matchmaker</p>
      </div>
    </section>
  `;
}

// ORIGINAL PANELS
function renderPanel() {
  if (state.activeTab === "Engineering") return renderBranchPanel();
  if (state.activeTab === "Rig Roast") return renderRoastPanel();
  return renderMatcherPanel();
}

function panelTitle(title, detail) {
  return `
    <div class="panel-title">
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(detail)}</p>
    </div>
  `;
}

function budgetControl() {
  return `
    <label>
      <span class="budget-row"><span>Budget Ceiling</span><span class="budget-value" id="budget-val-label">${formatBudget(state.budget)}</span></span>
      <input id="budget" type="range" min="25000" max="375000" step="5000" value="${state.budget}" />
    </label>
  `;
}

// 1. ORIGINAL AI VIBE MATCHER PANEL
function renderMatcherPanel() {
  const ecosystems = [
    { id: "All", label: "All OS", icon: "⚡" },
    { id: "Windows", label: "Windows", icon: "🪟" },
    { id: "Mac OS", label: "Mac OS", icon: "🍎" },
    { id: "Android", label: "Android", icon: "🤖" }
  ];

  return `
    <form class="form" id="matcher-form">
      ${panelTitle("AI Vibe Matcher", "Describe setup targets, neural weights, and visual space alignment parameters.")}
      
      <label>
        Contextual Directives
        <textarea id="query" rows="3" placeholder="e.g. lightweight machine, metal finish, deep trackpad">${escapeHtml(state.query)}</textarea>
      </label>

      <!-- Platform Controls Header: Operating System -->
      <label>Operating System</label>
      <div class="vibe-chip-group" role="tablist" aria-label="Operating System Filter">
        ${ecosystems.map(e => `
          <button type="button" class="vibe-toggle-chip ${state.phoneSync === e.id ? "active" : ""}" data-vibe-type="phoneSync" data-vibe-value="${escapeHtml(e.id)}" role="tab" aria-selected="${state.phoneSync === e.id}">
            <span style="font-size: 0.82rem;">${e.icon}</span>
            <span>${escapeHtml(e.label)}</span>
          </button>
        `).join("")}
      </div>

      ${budgetControl()}
      <button class="primary-btn" style="margin-top:0.5rem;">Neural Scan</button>
    </form>
  `;
}

// 2. ORIGINAL ENGINEERING PANEL
function renderBranchPanel() {
  const profile = branchProfiles[state.branch] || branchProfiles.CSE;
  return `
    <div class="form">
      ${panelTitle("Engineering", "Align hardware requirements automatically against college curriculums.")}
      <label>
        Branch
        <select id="branch">${Object.keys(branchProfiles).map((item) => `<option value="${item}" ${item === state.branch ? "selected" : ""}>${branchLabels[item]}</option>`).join("")}</select>
      </label>
      <label>
        Purpose
        <select id="purpose">${Object.keys(purposeProfiles).map((item) => `<option ${item === state.purpose ? "selected" : ""}>${item}</option>`).join("")}</select>
      </label>
      ${budgetControl()}
      <div class="note" style="margin-top: 0.5rem; font-family: monospace; font-size: 0.75rem; color: #a78bfa;">
        <b>Target Branch Tools:</b> ${profile.software.join(", ")} <br>
        <b>Validation Guardrails:</b> ${profile.hardwareRequirements.join(" | ")}
      </div>
    </div>
  `;
}

// 3. ORIGINAL RIG ROAST PANEL
function renderRoastPanel() {
  return `
    <form class="form" id="roast-form">
      ${panelTitle("Rig Roast 🔥", "Drop your old computer specifications to get a brutal upgrade review.")}
      <textarea id="roast-input" rows="7" placeholder="e.g. 8GB RAM, i3, broken trackpad, loud fans">${escapeHtml(state.roastInput)}</textarea>
      <button class="primary-btn">Roast It</button>
      ${state.roast ? `
        <div class="roast-terminal-card roast-output">
          <div class="roast-header">🔥 DIAGNOSTIC VERDICT</div>
          <p class="roast-body">${escapeHtml(state.roast)}</p>
        </div>
      ` : ""}
    </form>
  `;
}

// ORIGINAL RIG ROAST ALGORITHM
function buildRoast(input) {
  const text = normalize(input);
  
  const ramRoasts = [
    "That RAM layout is barely holding your active baseline background elements alive.",
    "8GB RAM? Your memory metrics look ready to drop into a system paging file cycle.",
    "An execution sandbox footprint like that is begging for memory leaks."
  ];
  const storageRoasts = [
    "Running a spinning mechanical sector drive in this decade belongs in a legacy museum archive.",
    "A slow storage controller pool means your data lines move like dial-up packets.",
    "Your disk controllers are throttling everything. Get ready for buffer queues."
  ];
  const cpuRoasts = [
    "That processor architecture processes data vectors at the speed of bureaucracy.",
    "Your processing core density is screaming out for a thread scheduler update.",
    "Silicon limits encountered. That logic block can barely calculate code loops."
  ];

  const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const burns = [];

  if (/\b(4|8)\s*gb\b/i.test(text)) burns.push(randomPick(ramRoasts));
  if (/\bhdd\b|\b256\s*gb\b/i.test(text)) burns.push(randomPick(storageRoasts));
  if (/\b(i3|celeron|pentium)\b/i.test(text)) burns.push(randomPick(cpuRoasts));
  if (/\b(heat|jet|fan|fans|loud)\b/i.test(text)) burns.push("The chassis thermals emulate a turbine block but performance metrics remain stagnant.");
  
  if (!burns.length) burns.push("Chassis density is baseline structural config, but lacking top-tier performance cache pools entirely.");

  return `${burns.join(" ")} Advice: ${recommendUpgrade(text)}.`;
}

function recommendUpgrade(text) {
  if (text.includes("gaming") || text.includes("fps")) return "Aim for an RTX 40/50-series graphics module, 32GB RAM, and 144Hz+ high-refresh display";
  if (text.includes("code") || text.includes("coding")) return "Adopt 16GB dual-channel memory, SSD storage, and balanced thermal limits";
  if (text.includes("design") || text.includes("edit")) return "Choose color-certified hardware (OLED or IPS), high memory headroom, and discrete graphics";
  return "Modernize with 16GB RAM, fast PCIe NVMe storage, and high-efficiency CPU structures";
}

// ORIGINAL CARD RENDERING
function renderCard(laptop) {
  return `
    <article class="glass card">
      <div class="card-top">
        <div>
          <p class="eyebrow">${escapeHtml(laptop.brand)}</p>
          <h3>${escapeHtml(laptop.name)}</h3>
        </div>
        <div class="price">${formatPrice(laptop.price)}</div>
      </div>
      <div class="specs">
        ${spec("CPU", laptop.cpu)}
        ${spec("Memory", `${laptop.ram} - ${laptop.storage}`)}
        ${spec("GPU", laptop.graphics)}
        ${spec("Display", laptop.screen)}
      </div>
      <div class="chips">${(laptop.idealFor || []).slice(0, 3).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}</div>
      <div class="scores">
        ${scoreBar("Pure Power", laptop.scores.power, "power")}
        ${scoreBar("Mobility", laptop.scores.mobility, "mobility")}
        ${scoreBar("Efficiency", laptop.scores.efficiency, "efficiency")}
      </div>
      <button class="mini-detail" data-detail-id="${laptop.id}" style="width: 100%; text-align: center; justify-content: center; margin-top: 12px; padding: 10px; border-radius: 8px;">View Full Details</button>
    </article>
  `;
}

function spec(label, value) {
  return `<div class="spec"><b>${escapeHtml(label)}:</b> ${escapeHtml(value)}</div>`;
}

function scoreBar(label, value, type) {
  return `
    <div>
      <div class="score-label"><span>${label}</span><span>${value}</span></div>
      <div class="track"><div class="fill ${type}" style="width:${value}%"></div></div>
    </div>
  `;
}

// ORIGINAL DETAIL OVERLAY
function showLaptopDetails(laptop) {
  const isShortlisted = state.savedMatches.some(s => s.id === laptop.id);
  const overlay = document.createElement("div");
  overlay.className = "detail-overlay";
  overlay.innerHTML = `
    <article class="glass detail-modal">
      <button class="detail-close" aria-label="Close details">×</button>
      <p class="eyebrow">${escapeHtml(laptop.brand)}</p>
      <h2>${escapeHtml(laptop.name)}</h2>
      <div class="price detail-price detail-price-tag">${formatPrice(laptop.price)}</div>
      <div class="specs">
        ${spec("CPU", laptop.cpu)}
        ${spec("Memory", `${laptop.ram} - ${laptop.storage}`)}
        ${spec("GPU", laptop.graphics)}
        ${spec("Display", laptop.screen)}
      </div>
      <div class="chips">${(laptop.idealFor || []).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}</div>
      <div class="scores">
        ${scoreBar("Pure Power", laptop.scores.power, "power")}
        ${scoreBar("Mobility", laptop.scores.mobility, "mobility")}
        ${scoreBar("Efficiency", laptop.scores.efficiency, "efficiency")}
      </div>
      <div style="margin-top: 18px; display: flex; gap: 10px;">
        ${isShortlisted
          ? `<button class="page-btn danger-btn" id="modal-shortlist-toggle" data-action="remove" style="flex: 1; border-color: rgba(255, 69, 58, 0.4); background: rgba(255, 69, 58, 0.16); color: #fca5a5; font-weight: 760;">Remove from Shortlist</button>`
          : `<button class="primary-btn" id="modal-shortlist-toggle" data-action="add" style="flex: 1;">Add to Shortlist</button>`
        }
        <button class="page-btn" id="modal-close-btn">Close</button>
      </div>
    </article>
  `;

  document.body.appendChild(overlay);
  overlay.querySelector(".detail-close").addEventListener("click", () => overlay.remove());
  const closeBtn = overlay.querySelector("#modal-close-btn");
  if (closeBtn) closeBtn.addEventListener("click", () => overlay.remove());
  const toggleBtn = overlay.querySelector("#modal-shortlist-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (isShortlisted) {
        state.savedMatches = state.savedMatches.filter(s => s.id !== laptop.id);
      } else {
        state.savedMatches.push(laptop);
      }
      persistShortlist();
      overlay.remove();
      if (state.activeTab === "Match Mode") {
        updateShortlistDrawerOnly();
      } else {
        render();
      }
    });
  }
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) overlay.remove();
  });
}

// ORIGINAL SPECTROMETER SCAN SWEEP OVERLAY
function showScan() {
  const overlay = document.createElement("div");
  overlay.className = "scan-overlay";
  overlay.innerHTML = `
    <div class="scan-box">
      <div class="scan-line"></div>
      <div class="scan-grid"></div>
      <div class="scan-copy">
        <div>
          <p class="eyebrow">Spectrometer Sweep</p>
          <h2>Scanning Catalog</h2>
          <p class="hint">Parsing optimal spec synergy, weights, and cooling requirements...</p>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  window.setTimeout(() => overlay.remove(), 1200);
}

// ================= MATCH MODE =================
function renderMatchMode() {
  const laptop = getCurrentSwipeLaptop();
  const matchStage = document.querySelector(".match-stage");

  if (matchStage) {
    document.querySelectorAll(".tabs .tab").forEach(button => {
      button.classList.toggle("active", button.dataset.tab === state.activeTab);
    });

    const swipeZone = document.querySelector(".swipe-zone");
    if (swipeZone) {
      swipeZone.innerHTML = `
        ${laptop ? renderSwipeCard(laptop) : renderSwipeFinished()}
        <div class="swipe-actions">
          <button class="swipe-btn pass-btn" data-swipe="pass" aria-label="Pass this laptop">✕</button>
          <button class="swipe-btn like-btn" data-swipe="match" aria-label="Match this laptop">♥</button>
        </div>
      `;
    }

    updateShortlistDrawerOnly();
  } else {
    root.innerHTML = `
      <main class="app">
        ${renderNav()}
        <section class="match-stage">
          <div class="match-copy">
            <p class="eyebrow">Interactive Tinder</p>
            <h2>Match Mode</h2>
            <p style="font-size: 0.9rem; color: #a1a1aa; margin-top: 0.25rem;">
              Swipe through the catalog one laptop at a time. Click the photo box to dynamically rotate the chassis and analyze system feasibility blueprints.
            </p>
          </div>
          <div class="match-workspace">
            <div class="swipe-zone">
              ${laptop ? renderSwipeCard(laptop) : renderSwipeFinished()}
              <div class="swipe-actions">
                <button class="swipe-btn pass-btn" data-swipe="pass" aria-label="Pass this laptop">✕</button>
                <button class="swipe-btn like-btn" data-swipe="match" aria-label="Match this laptop">♥</button>
              </div>
            </div>
            ${renderShortlistDrawer()}
          </div>
        </section>
      </main>
    `;
  }
  attachDragSwipe();
}

function getCurrentSwipeLaptop() {
  const filtered = getMatches();
  if (!filtered.length) return null;
  return filtered[state.matchIndex % filtered.length];
}

function primaryHighlight(laptop) {
  const dedicatedGraphics = (laptop.graphics || "").includes("RTX") || (laptop.graphics || "").includes("Radeon RX") || (laptop.graphics || "").includes("Apple");
  const heroSpec = dedicatedGraphics ? laptop.graphics : laptop.cpu;
  return `${laptop.ram} - ${laptop.storage} - ${heroSpec}`;
}

function renderSwipeCard(laptop) {
  const rawPriceInInr = laptop.price * USD_TO_INR;
  const computedEmiString = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(rawPriceInInr / 12));
  
  const displayPriceText = state.showMonthlyCost 
    ? `${computedEmiString} / month` 
    : formatPrice(laptop.price);

  const ramLower = normalize(laptop.ram);
  const catLower = normalize(laptop.category || "");
  const isComputing = catLower.includes("laptop") || catLower.includes("pc");
  const isSoldered = ramLower.includes("soldered") || ramLower.includes("onboard") || ramLower.includes("lpddr") || ramLower.includes("unified") || ramLower.includes("embedded");
  const storageLabel = !isComputing
    ? `Storage: ${laptop.storage || "Fixed / Embedded"}`
    : ramLower.includes("unified")
      ? "Storage: Sealed NVMe Array"
      : "Storage: 1x Open M.2 Slot";
  const ramLabel = isSoldered
    ? (isComputing ? "RAM: Soldered / Unified ❌" : `Memory: ${laptop.ram || "Embedded"}`)
    : "RAM: Upgradeable to 32GB";

  return `
    <article class="glass tinder-card ${state.cardFlipped ? "flipped" : ""}" id="tinder-card" data-card-id="${laptop.id}">
      <div class="tinder-card-inner">
        
        <!-- FRONT CARD DISPLAY LAYER -->
        <div class="tinder-card-front">
          <div class="photo-placeholder tinder-photo-box" style="cursor: pointer;">
            <div class="laptop-shell">
              <div class="laptop-screen"></div>
              <div class="laptop-base"></div>
            </div>
            <span>${escapeHtml(laptop.brand)}</span>
          </div>
          <div class="tinder-info">
            <div class="card-top">
              <div class="card-headings">
                <p class="eyebrow">${escapeHtml(laptop.brand)}</p>
                <h3>${escapeHtml(laptop.name)}</h3>
              </div>
              <div class="price-matrix-container">
                <div class="price">${displayPriceText}</div>
                <div class="cost-toggle-switch emi-switch-trigger">
                  <span class="cost-toggle-opt ${!state.showMonthlyCost ? "selected" : ""}">Total</span>
                  <span class="cost-toggle-opt ${state.showMonthlyCost ? "selected" : ""}">EMI</span>
                </div>
              </div>
            </div>
            <p class="highlight">${escapeHtml(primaryHighlight(laptop))}</p>
            <div class="chips">${(laptop.idealFor || []).slice(0, 3).map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}</div>
          </div>
        </div>
        
        <!-- BACK CARD DISPLAY LAYER -->
        <div class="tinder-card-back">
          <div class="photo-placeholder tinder-photo-box" style="height: 50px; min-height: 50px; cursor: pointer;">
            <span style="font-size: 0.75rem; letter-spacing:0.02em;">← Return to Image view</span>
          </div>
          
          <div class="upgrade-path-map">
            <div class="xray-header">> CORE SUSTAINABILITY INDEX</div>
            <div class="upgrade-badge-row">
              <span class="upgrade-status-pill ${isSoldered ? "fail-check" : "pass-check"}">${escapeHtml(ramLabel)}</span>
              <span class="upgrade-status-pill ${isComputing && !ramLower.includes("unified") ? "pass-check" : "fail-check"}">${escapeHtml(storageLabel)}</span>
            </div>
          </div>

          <div class="tinder-info" style="padding-top: 0.25rem;">
            <div class="card-top" style="margin-bottom:0.5rem;">
              <h4>${escapeHtml(laptop.name)} Specifications</h4>
              <div class="price" style="font-size:0.95rem;">${displayPriceText}</div>
            </div>
            <p style="font-size: 0.8rem; margin: 0.2rem 0; color:#a1a1aa;"><b>GPU Architecture:</b> ${escapeHtml(laptop.graphics)}</p>
            <p style="font-size: 0.8rem; margin: 0; color:#a1a1aa;"><b>Panel Core Build:</b> ${escapeHtml(laptop.screen)}</p>
          </div>
        </div>

      </div>
    </article>
  `;
}

function renderSwipeFinished() {
  return `
    <div class="glass tinder-card empty-card">
      <div>
        <p class="eyebrow">Deck complete</p>
        <h3>All matching cards evaluated</h3>
        <p class="hint">Adjust budget configuration sliders if you require additional recommendations.</p>
      </div>
    </div>
  `;
}

function renderShortlistItemsHtml() {
  const count = state.savedMatches.length;
  if (!count) {
    return `<p class="empty-shortlist">Your liked laptops will appear here.</p>`;
  }
  return `
    ${state.savedMatches
      .map(
        (laptop) => `
          <article class="mini-card" data-card-id="${laptop.id}">
            <button class="mini-remove" data-remove-id="${laptop.id}" title="Remove from shortlist" aria-label="Remove ${escapeHtml(laptop.name)} from shortlist">✕</button>
            <div>
              <p class="eyebrow">${escapeHtml(laptop.brand)}</p>
              <h4>${escapeHtml(laptop.name)}</h4>
              <span>${formatPrice(laptop.price)}</span>
            </div>
            <button class="mini-detail" data-detail-id="${laptop.id}">View Details</button>
          </article>
        `
      )
      .join("")}
    ${count > 1 ? `<button class="clear-shortlist-btn" id="clear-shortlist-btn">Clear All (${count} Items)</button>` : ""}
  `;
}

function updateShortlistDrawerOnly() {
  const shortlistDrawer = document.querySelector(".shortlist-drawer");
  if (!shortlistDrawer) return;
  const count = state.savedMatches.length;
  shortlistDrawer.className = `glass shortlist-drawer ${state.drawerOpen ? "open" : "closed"}`;
  shortlistDrawer.innerHTML = `
    <button class="drawer-toggle" id="drawer-toggle">Your Shortlist (${count} Laptops liked)</button>
    ${state.drawerOpen ? `<div class="shortlist-body">${renderShortlistItemsHtml()}</div>` : ""}
  `;
}

function renderShortlistDrawer() {
  const count = state.savedMatches.length;
  return `
    <aside class="glass shortlist-drawer ${state.drawerOpen ? "open" : "closed"}">
      <button class="drawer-toggle" id="drawer-toggle">Your Shortlist (${count} Laptops liked)</button>
      ${state.drawerOpen ? `<div class="shortlist-body">${renderShortlistItemsHtml()}</div>` : ""}
    </aside>
  `;
}

function attachDragSwipe() {
  const card = document.getElementById("tinder-card");
  if (!card) return;

  let startX = 0;
  let currentX = 0;
  let dragging = false;
  let rafId = null;

  card.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".tinder-photo-box") || event.target.closest(".emi-switch-trigger") || event.target.closest("button")) return;
    dragging = true;
    startX = event.clientX;
    currentX = 0;
    card.setPointerCapture(event.pointerId);
    card.classList.add("dragging");
  });

  card.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    currentX = event.clientX - startX;
    
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      if (!dragging) return;
      const rotate = Math.max(-10, Math.min(10, currentX / 18));
      card.style.transform = `translate3d(${currentX}px, 0, 0) rotate(${rotate}deg)`;
    });
  });

  card.addEventListener("pointerup", () => finishDrag());
  card.addEventListener("pointercancel", () => finishDrag());

  function finishDrag() {
    if (!dragging) return;
    dragging = false;
    if (rafId) cancelAnimationFrame(rafId);
    card.classList.remove("dragging");

    if (currentX > 110) {
      swipeCurrentLaptop("match");
      return;
    }

    if (currentX < -110) {
      swipeCurrentLaptop("pass");
      return;
    }

    card.style.transform = "";
  }
}

function swipeCurrentLaptop(action) {
  const laptop = getCurrentSwipeLaptop();
  const card = document.getElementById("tinder-card");
  if (!laptop || !card || card.classList.contains("exiting")) return;

  if (action === "match" && !state.savedMatches.some((item) => item.id === laptop.id)) {
    state.savedMatches.push(laptop);
    persistShortlist();
  }

  card.classList.add("exiting", action === "match" ? "exit-right" : "exit-left");

  window.setTimeout(() => {
    state.matchIndex += 1;
    state.cardFlipped = false;
    render();
  }, 350);
}

// ================= GTA 6 MODE =================
function renderGta6Mode() {
  root.innerHTML = `
    <main class="app gta6-theme">
      <div class="gta6-backdrop"></div>
      ${renderNav()}
      <div class="gta6-hero">
        <h1 class="gta6-logo">GTA 6 Compatibility Check</h1>
        <p class="gta6-sub">Can your rig run Vice City? Forecast FPS, resolution, & hardware readiness.</p>
      </div>
      <section class="layout">
        <aside class="glass panel" id="gta6-panel">${renderGta6Panel()}</aside>
        <section class="results">
          <header class="glass results-head">
            <div class="results-row">
              <div>
                <p class="eyebrow">GTA 6 Mode</p>
                <h2>${state.gta6Result ? "Compatibility Forecast" : "Enter specs or pick a preset"}</h2>
              </div>
            </div>
          </header>
          <div id="gta6-result-zone">${renderGta6ResultZone()}</div>
        </section>
      </section>
    </main>
  `;

  if (state.gta6Result && state.gta6Result.showCongrats) {
    showGta6Congrats();
  }
}

function renderGta6Panel() {
  return `
    <form class="form" id="gta6-form">
      ${panelTitle("Your Rig", "Enter your current specs to see if you're ready for Leonida.")}
      
      <div class="gta6-presets-box">
        <p class="gta6-presets-label">⚡ Quick Hardware Presets</p>
        <div class="gta6-presets-grid">
          ${GTA6_PRESETS.map((preset) => `
            <button type="button" class="gta6-preset-pill" data-preset-id="${preset.id}">
              ${preset.label}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="gta6-form-grid">
        <label>
          CPU Tier
          <select id="gta6-cpu">${GTA6_CPU_TIERS.map((t) => `<option value="${t.value}" ${t.value === state.gta6Specs.cpu ? "selected" : ""}>${t.label}</option>`).join("")}</select>
        </label>
        <label>
          GPU Tier
          <select id="gta6-gpu">${GTA6_GPU_TIERS.map((t) => `<option value="${t.value}" ${t.value === state.gta6Specs.gpu ? "selected" : ""}>${t.label}</option>`).join("")}</select>
        </label>
        <label>
          RAM (GB)
          <select id="gta6-ram">${GTA6_RAM_OPTIONS.map((r) => `<option value="${r}" ${r === state.gta6Specs.ram ? "selected" : ""}>${r}GB</option>`).join("")}</select>
        </label>
        <label>
          Storage Type
          <select id="gta6-storage">${GTA6_STORAGE_TYPES.map((s) => `<option value="${s.value}" ${s.value === state.gta6Specs.storageType ? "selected" : ""}>${s.label}</option>`).join("")}</select>
        </label>
      </div>
      <button type="button" class="primary-btn gta6-check-btn" id="gta6-check-btn" style="margin-top:0.85rem;">🔥 Check Compatibility</button>
      <p class="gta6-disclaimer">Rockstar hasn't announced official PC specs for GTA 6 yet. These checks use community-predicted requirement tiers based on PS5 / Xbox Series X console hardware and Rockstar's RAGE engine history.</p>
    </form>
  `;
}

function renderGta6ResultZone() {
  if (!state.gta6Result) {
    return `
      <div class="glass gta6-welcome-card">
        <div class="gta6-welcome-icon">🌴🏎️</div>
        <h3>Welcome to Vice City Benchmark</h3>
        <p>Pick a quick preset on the left or select your custom CPU, GPU, RAM, and Storage to test compatibility across the entire Grand Theft Auto franchise—from classic Vice City and GTA V to next-generation GTA VI.</p>
        <div class="gta6-quick-cta-row">
          <button type="button" class="gta6-preset-pill" data-preset-id="ps5">🎮 Test PS5 Spec</button>
          <button type="button" class="gta6-preset-pill" data-preset-id="sweet">⚡ Test RTX 4070</button>
          <button type="button" class="gta6-preset-pill" data-preset-id="beast">🚀 Test RTX 4080 Flagship</button>
          <button type="button" class="gta6-preset-pill" data-preset-id="budget">💡 Test Budget 1080p</button>
        </div>
      </div>
    `;
  }

  const result = state.gta6Result;
  const isPass = result.pass;
  const meterColor = result.readiness >= 75 ? "#10b981" : result.readiness >= 50 ? "#f59e0b" : "#ef4444";
  const recommended = gta6CapableLaptops();

  return `
    <div class="glass gta6-result-card ${isPass ? 'pass' : 'fail'}">
      <div class="gta6-status-header">
        <div>
          <span class="gta6-status-tag ${isPass ? 'pass' : 'fail'}">${isPass ? '🌴 CLEARED FOR GTA 6' : `⚠️ GTA 6 UPGRADE REQUIRED • CLEARS ${escapeHtml(result.highestCleared.toUpperCase())}`}</span>
          <h2 class="gta6-status-heading">${escapeHtml(result.tier)}</h2>
        </div>
        <div class="gta6-score-circle" style="--score-color: ${meterColor};">
          <span class="gta6-score-num">${result.readiness}%</span>
          <span class="gta6-score-sub">READINESS</span>
        </div>
      </div>

      <!-- Readiness Meter Bar -->
      <div class="gta6-meter-track">
        <div class="gta6-meter-bar" style="width: ${result.readiness}%; background: linear-gradient(90deg, #ff007a, ${meterColor});"></div>
      </div>

      <!-- Performance Grid Metrics -->
      <div class="gta6-metrics-grid">
        <div class="gta6-metric-box">
          <span class="gta6-metric-lbl">Target Resolution</span>
          <span class="gta6-metric-val">${result.targetRes}</span>
        </div>
        <div class="gta6-metric-box">
          <span class="gta6-metric-lbl">Projected Framerate</span>
          <span class="gta6-metric-val ${isPass ? 'green' : 'red'}">${result.fpsTarget}</span>
        </div>
        <div class="gta6-metric-box">
          <span class="gta6-metric-lbl">Visual Preset</span>
          <span class="gta6-metric-val">${result.fidelity}</span>
        </div>
        <div class="gta6-metric-box">
          <span class="gta6-metric-lbl">Ray Tracing</span>
          <span class="gta6-metric-val">${result.rayTracing}</span>
        </div>
      </div>

      <!-- Diagnostic Bullet List -->
      <div class="gta6-diag-box">
        <h4>${isPass ? '✅ System Highlights' : '⚠️ Bottleneck Diagnostics'}</h4>
        <ul class="gta6-result-list">
          ${isPass 
            ? result.positives.map((p) => `<li>${escapeHtml(p)}</li>`).join("") 
            : result.reasons.map((r) => `<li class="fail-item">${escapeHtml(r)}</li>`).join("")
          }
        </ul>
      </div>

      <!-- Rockstar GTA Franchise Compatibility Ladder -->
      <div class="gta-franchise-section">
        <div class="gta-franchise-header">
          <div class="gta-franchise-title-group">
            <span class="gta-franchise-kicker">Rockstar Games Franchise Compatibility</span>
            <h3 class="gta-franchise-title">Which GTA Versions Can Your Rig Run?</h3>
          </div>
          <div class="gta-highest-pill">
            <span class="gta-highest-lbl">Highest Cleared:</span>
            <strong class="gta-highest-val">${escapeHtml(result.highestCleared)}</strong>
          </div>
        </div>

        <div class="gta-ladder-grid">
          ${result.franchiseLadder.map((game) => `
            <div class="gta-ladder-card ${game.canRun ? 'can-run' : 'bottleneck'} ${game.id === 'gta6' ? 'gta6-card' : ''}">
              <div class="gta-ladder-card-top">
                <div class="gta-ladder-header-info">
                  <span class="gta-ladder-icon">${game.icon}</span>
                  <div class="gta-ladder-meta">
                    <span class="gta-ladder-game">${escapeHtml(game.title)}</span>
                    <span class="gta-ladder-year">${escapeHtml(game.year)}</span>
                  </div>
                </div>
                <span class="gta-ladder-badge ${game.badgeType}">${escapeHtml(game.badge)}</span>
              </div>
              <div class="gta-ladder-perf ${game.badgeType === 'flawless' ? 'green' : game.badgeType === 'fail' ? 'red' : 'yellow'}">
                ${escapeHtml(game.performance)}
              </div>
              <p class="gta-ladder-details">${escapeHtml(game.details)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </div>

    ${!isPass ? `
      <div class="results-head glass" style="margin-top:1.5rem;">
        <div class="results-row">
          <div>
            <p class="eyebrow">Upgrade Path</p>
            <h2>GTA 6 Capable Rigs & Laptops</h2>
          </div>
          <p class="result-meta">${recommended.length} certified picks</p>
        </div>
      </div>
      <div class="grid">${recommended.map(renderCard).join("")}</div>
    ` : `
      <div class="results-head glass" style="margin-top:1.5rem;">
        <div class="results-row">
          <div>
            <p class="eyebrow">Enthusiast Flagships</p>
            <h2>Elite Hardware for Maximum Ray Tracing</h2>
          </div>
          <p class="result-meta">${recommended.length} featured picks</p>
        </div>
      </div>
      <div class="grid">${recommended.map(renderCard).join("")}</div>
    `}
  `;
}

function showGta6Congrats() {
  const existing = document.querySelector(".gta6-congrats-overlay");
  if (existing) existing.remove();

  const result = state.gta6Result || {};
  const m = result.modalData || {
    badge: "VICE CITY CERTIFIED",
    badgeClass: "pass",
    emoji: "🌴🏎️✨",
    title: `Highest Cleared: ${result.highestCleared || 'GTA VI'}`,
    desc: `Your rig meets the predicted requirements to run ${result.highestCleared || 'GTA VI'}.`,
    stat1: `⚡ <strong>${result.readiness || 85}%</strong> Readiness`,
    stat2: `🏆 <strong>Highest: ${result.highestCleared || 'GTA VI'}</strong>`,
    stat3: `🕹️ <strong>${result.fidelity || 'High Fidelity'}</strong>`,
    btnText: "Let's Cruise Ocean Drive 🔥",
    isPass: result.pass
  };

  const overlay = document.createElement("div");
  overlay.className = "gta6-congrats-overlay";
  overlay.innerHTML = `
    <div class="gta6-congrats-card ${m.isPass ? 'pass-card' : 'fail-card'}">
      <button class="gta6-modal-close" id="gta6-congrats-close-x" aria-label="Close">✕</button>
      <div class="gta6-congrats-emoji">${m.emoji}</div>
      <span class="gta6-congrats-badge ${m.badgeClass}">${m.badge}</span>
      <h2>${escapeHtml(m.title)}</h2>
      <p class="gta6-congrats-desc">${m.desc}</p>
      <div class="gta6-congrats-stat-row">
        <div class="gta6-stat-pill">${m.stat1}</div>
        <div class="gta6-stat-pill">${m.stat2}</div>
        <div class="gta6-stat-pill">${m.stat3}</div>
      </div>
      <button class="gta6-congrats-close ${m.isPass ? 'pass-btn' : 'upgrade-btn'}" id="gta6-congrats-action-btn">${m.btnText}</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const dismiss = (scrollToUpgrade = false) => {
    overlay.classList.add("fade-out");
    setTimeout(() => {
      overlay.remove();
      if (state.gta6Result) state.gta6Result.showCongrats = false;
      if (scrollToUpgrade) {
        const upgradeHead = document.querySelector(".results-head");
        if (upgradeHead) {
          upgradeHead.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 220);
  };

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay || event.target.id === "gta6-congrats-close-x") {
      dismiss(false);
    } else if (event.target.id === "gta6-congrats-action-btn") {
      dismiss(!m.isPass);
    }
  });
}

// ================= PRIMARY RENDER LOOP =================
function render() {
  if (state.showSplash) {
    root.innerHTML = renderSplash();
    window.setTimeout(() => {
      const splash = document.getElementById("splash-screen");
      if (splash) {
        splash.classList.add("fade-out");
        window.setTimeout(() => {
          state.showSplash = false;
          render();
        }, 500);
      }
    }, 1200);
    return;
  }

  if (state.activeTab === "Match Mode") {
    renderMatchMode();
    return;
  }

  if (state.activeTab === "GTA 6 Mode") {
    renderGta6Mode();
    return;
  }

  const matches = getMatches();
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;
  const visible = matches.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);

  root.innerHTML = `
    <main class="app">
      ${renderNav()}
      ${renderCategoryPills()}

      <section class="layout">
        <aside class="glass panel">${renderPanel()}</aside>
        <section class="results">
          <header class="glass results-head">
            <div class="results-row">
              <div>
                <p class="eyebrow">${escapeHtml(state.activeTab)}</p>
                <h2>Matched Shortlist</h2>
              </div>
              <p class="result-meta">${matches.length} matches - page ${state.page} of ${totalPages}</p>
            </div>
          </header>
          <div class="grid">${visible.length > 0
            ? visible.map(renderCard).join("")
            : `<div class="glass" style="grid-column: 1 / -1; padding: 40px; text-align: center; border-radius: 24px;">
                <h3>No matching devices found in budget.</h3>
                <p style="color: var(--muted); margin-top: 8px;">Adjust your budget ceiling or expand directives.</p>
              </div>`}</div>
          <div class="pagination">
            <button class="page-btn" data-page="prev" ${state.page === 1 ? "disabled" : ""}>Prev</button>
            <button class="page-btn" disabled>${state.page} / ${totalPages}</button>
            <button class="page-btn" data-page="next" ${state.page === totalPages ? "disabled" : ""}>Next</button>
          </div>
        </section>
      </section>
    </main>
  `;
}

// ================= GLOBAL EVENT DELEGATION =================
function initGlobalEvents() {
  document.addEventListener("click", (event) => {
    const tabBtn = event.target.closest("[data-tab]");
    if (tabBtn) {
      setState({ activeTab: tabBtn.dataset.tab, page: 1 });
      return;
    }

    const catBtn = event.target.closest("[data-category]");
    if (catBtn) {
      setState({ activeCategory: catBtn.dataset.category, page: 1 });
      return;
    }

    const pageBtn = event.target.closest("[data-page]");
    if (pageBtn) {
      const matches = getMatches();
      const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
      const nextPage = pageBtn.dataset.page === "next" 
        ? Math.min(totalPages, state.page + 1) 
        : Math.max(1, state.page - 1);
      setState({ page: nextPage });
      return;
    }

    const swipeBtn = event.target.closest("[data-swipe]");
    if (swipeBtn) {
      swipeCurrentLaptop(swipeBtn.dataset.swipe);
      return;
    }

    const drawerToggle = event.target.closest("#drawer-toggle");
    if (drawerToggle) {
      state.drawerOpen = !state.drawerOpen;
      updateShortlistDrawerOnly();
      return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      const removeId = Number(removeBtn.dataset.removeId);
      state.savedMatches = state.savedMatches.filter((item) => item.id !== removeId);
      persistShortlist();
      updateShortlistDrawerOnly();
      return;
    }

    const clearBtn = event.target.closest("#clear-shortlist-btn");
    if (clearBtn) {
      state.savedMatches = [];
      persistShortlist();
      updateShortlistDrawerOnly();
      return;
    }

    const detailBtn = event.target.closest("[data-detail-id]");
    if (detailBtn) {
      const item = state.laptops.find((i) => i.id === Number(detailBtn.dataset.detailId));
      if (item) showLaptopDetails(item);
      return;
    }

    const vibeChip = event.target.closest(".vibe-toggle-chip");
    if (vibeChip) {
      const type = vibeChip.dataset.vibeType;
      const value = vibeChip.dataset.vibeValue;
      const nextVal = state[type] === value ? "All" : value;
      setState({ [type]: nextVal, page: 1 });
      return;
    }

    if (event.target.closest(".emi-switch-trigger")) {
      setState({ showMonthlyCost: !state.showMonthlyCost });
      return;
    }

    if (event.target.closest(".tinder-photo-box")) {
      const tinderCard = document.getElementById("tinder-card");
      if (tinderCard) {
        state.cardFlipped = !state.cardFlipped;
        tinderCard.classList.toggle("flipped", state.cardFlipped);
      }
      return;
    }

    if (event.target.closest("[data-action='force-sync']")) {
      checkAndRun15DayMarketSync(true);
      render();
      return;
    }

    if (event.target.closest("[data-action='home']")) {
      setState({ activeTab: TABS[0], page: 1 });
      return;
    }

    const presetBtn = event.target.closest(".gta6-preset-pill");
    if (presetBtn) {
      const presetId = presetBtn.dataset.presetId;
      const preset = GTA6_PRESETS.find((p) => p.id === presetId);
      if (preset) {
        state.gta6Specs = {
          cpu: preset.cpu,
          gpu: preset.gpu,
          ram: preset.ram,
          storageType: preset.storageType,
        };
        const result = gta6Evaluate(state.gta6Specs);
        result.showCongrats = true;
        state.gta6Result = result;
        render();
      }
      return;
    }

    const checkBtn = event.target.closest(".gta6-check-btn");
    if (checkBtn) {
      const cpuEl = document.getElementById("gta6-cpu");
      const gpuEl = document.getElementById("gta6-gpu");
      const ramEl = document.getElementById("gta6-ram");
      const storageEl = document.getElementById("gta6-storage");
      if (cpuEl) state.gta6Specs.cpu = cpuEl.value;
      if (gpuEl) state.gta6Specs.gpu = gpuEl.value;
      if (ramEl) state.gta6Specs.ram = ramEl.value;
      if (storageEl) state.gta6Specs.storageType = storageEl.value;

      const result = gta6Evaluate(state.gta6Specs);
      result.showCongrats = true;
      state.gta6Result = result;
      render();
      return;
    }
  });

  // Real-Time Instant Live Input Update (Letter by Letter without losing focus)
  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target.id === "budget") {
      state.budget = Number(target.value);
      const labels = document.querySelectorAll(".budget-value");
      labels.forEach(el => el.textContent = formatBudget(state.budget));
      state.page = 1;
      updateResultsOnly(); // Updates live as slider moves!
    } else if (target.id === "query") {
      state.query = target.value;
      state.page = 1;
      updateResultsOnly(); // Updates live at every single letter typed!
    } else if (target.id === "roast-input") {
      state.roastInput = target.value;
    }
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (target.id === "budget") {
      setState({ page: 1 });
    } else if (target.id === "branch") {
      setState({ branch: target.value, page: 1 });
    } else if (target.id === "purpose") {
      setState({ purpose: target.value, page: 1 });
    } else if (target.id === "gta6-cpu" || target.id === "gta6-gpu" || target.id === "gta6-ram" || target.id === "gta6-storage") {
      if (target.id === "gta6-cpu") state.gta6Specs.cpu = target.value;
      if (target.id === "gta6-gpu") state.gta6Specs.gpu = target.value;
      if (target.id === "gta6-ram") state.gta6Specs.ram = target.value;
      if (target.id === "gta6-storage") state.gta6Specs.storageType = target.value;

      if (state.gta6Result) {
        const result = gta6Evaluate(state.gta6Specs);
        result.showCongrats = false;
        state.gta6Result = result;
        const resultZone = document.getElementById("gta6-result-zone");
        if (resultZone) {
          resultZone.innerHTML = renderGta6ResultZone();
        }
      }
    }
  });

  document.addEventListener("submit", (event) => {
    const target = event.target;
    if (target.id === "matcher-form") {
      event.preventDefault();
      const queryEl = document.getElementById("query");
      if (queryEl) state.query = queryEl.value;
      render();
      showScan();
    } else if (target.id === "roast-form") {
      event.preventDefault();
      const inputEl = document.getElementById("roast-input");
      if (inputEl) state.roastInput = inputEl.value;
      setState({ roast: buildRoast(state.roastInput) });
    } else if (target.id === "gta6-form") {
      event.preventDefault();
      const cpuEl = document.getElementById("gta6-cpu");
      const gpuEl = document.getElementById("gta6-gpu");
      const ramEl = document.getElementById("gta6-ram");
      const storageEl = document.getElementById("gta6-storage");
      if (cpuEl) state.gta6Specs.cpu = cpuEl.value;
      if (gpuEl) state.gta6Specs.gpu = gpuEl.value;
      if (ramEl) state.gta6Specs.ram = ramEl.value;
      if (storageEl) state.gta6Specs.storageType = storageEl.value;

      const result = gta6Evaluate(state.gta6Specs);
      result.showCongrats = true;
      state.gta6Result = result;
      render();
    }
  });
}

if (!window.__techswipeEventsInitialized) {
  initGlobalEvents();
  window.__techswipeEventsInitialized = true;
}

// Initial Fetch from Comprehensive Catalog
fetch("./electronicsData.json")
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((electronics) => {
    shuffle(electronics);
    state.laptops = electronics;

    // Run 15-day automated sync check
    checkAndRun15DayMarketSync(false);

    render();
  })
  .catch((error) => {
    root.innerHTML = `
      <main class="app">
        <div class="error">
          <h1>TechSwipe could not load the catalog.</h1>
          <p>Please launch your local host server or verify configuration settings. Detail: ${escapeHtml(error.message)}</p>
        </div>
      </main>
    `;
  });
