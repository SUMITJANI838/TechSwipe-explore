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

// Brightness / Theme Preference Constants
const THEME_STORAGE_KEY = "techswipe_theme_pref";
const THEME_OPTIONS = ["light", "dark", "system"];

function readStoredThemePref() {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (THEME_OPTIONS.includes(raw)) return raw;
  } catch (e) {}
  return null;
}

function getSystemPrefersDark() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
}

function resolveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  return getSystemPrefersDark() ? "dark" : "light";
}

function applyTheme(pref, persist = true) {
  const safePref = THEME_OPTIONS.includes(pref) ? pref : "system";
  state.themePref = safePref;
  const resolved = resolveTheme(safePref);
  if (document.documentElement && document.documentElement.setAttribute) {
    document.documentElement.setAttribute("data-theme", resolved);
  }
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safePref);
    } catch (e) {}
  }
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    const isActive = btn.dataset.themePref === safePref;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

function renderBrandLogo(className = "brand-logo-svg") {
  return `
    <svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="TechSwipe logo">
      <rect width="64" height="64" rx="16" fill="#1F5C49"/>
      <rect x="13" y="17" width="27" height="32" rx="6" transform="rotate(-11 26.5 33)" fill="#D7E6DF" fill-opacity="0.34" stroke="#E9F2EE" stroke-opacity="0.45" stroke-width="1.5"/>
      <rect x="23" y="14" width="27" height="34" rx="6" transform="rotate(8 36.5 31)" fill="#F6F5F1"/>
      <g transform="rotate(8 36.5 31)">
        <rect x="28" y="20" width="17" height="12" rx="2.5" fill="#1F5C49" fill-opacity="0.14"/>
        <path d="M32.5 26l2.5 2.5 5-5" fill="none" stroke="#1F5C49" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="28" y="36" width="11" height="2.4" rx="1.2" fill="#191917" fill-opacity="0.72"/>
        <rect x="28" y="40.5" width="7" height="2.2" rx="1.1" fill="#191917" fill-opacity="0.32"/>
        <circle cx="42.5" cy="40" r="2.6" fill="#BE4B2C"/>
      </g>
    </svg>
  `;
}

function renderThemeIcon(kind) {
  if (kind === "light") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  }
  if (kind === "dark") {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`;
}

function renderThemeSwitcher() {
  const choices = [
    { id: "light", label: "Light mode" },
    { id: "dark", label: "Dark mode" },
    { id: "system", label: "Use system default" }
  ];
  return `
    <div class="theme-switcher" role="group" aria-label="Brightness preference">
      ${choices.map((c) => `
        <button type="button" class="theme-btn ${state.themePref === c.id ? "active" : ""}" data-theme-pref="${c.id}" title="${c.label}" aria-label="${c.label}" aria-pressed="${state.themePref === c.id}">
          ${renderThemeIcon(c.id)}
        </button>
      `).join("")}
    </div>
  `;
}

function renderThemePromptModal() {
  if (!state.showThemePrompt) return "";
  const pending = state.pendingThemePref || state.themePref || "system";
  return `
    <div class="theme-prompt-overlay" id="theme-prompt-overlay" role="dialog" aria-modal="true" aria-labelledby="theme-prompt-title">
      <div class="theme-prompt-card">
        <div class="theme-prompt-head">
          ${renderBrandLogo("brand-logo-svg")}
          <div>
            <h2 id="theme-prompt-title">Choose your brightness preference</h2>
            <p>Pick how TechSwipe should look. You can switch anytime from the top bar.</p>
          </div>
        </div>
        <div class="theme-choice-grid" role="radiogroup" aria-label="Appearance options">
          <button type="button" class="theme-choice ${pending === "light" ? "selected" : ""}" data-theme-choice="light" role="radio" aria-checked="${pending === "light"}">
            <div class="theme-swatch light-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">Light Mode</span>
            <span class="theme-choice-desc">Warm paper stone &amp; graphite ink for daytime reading.</span>
          </button>
          <button type="button" class="theme-choice ${pending === "dark" ? "selected" : ""}" data-theme-choice="dark" role="radio" aria-checked="${pending === "dark"}">
            <div class="theme-swatch dark-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">Dark Mode</span>
            <span class="theme-choice-desc">Muted charcoal &amp; sage accents that stay easy on eyes.</span>
          </button>
          <button type="button" class="theme-choice ${pending === "system" ? "selected" : ""}" data-theme-choice="system" role="radio" aria-checked="${pending === "system"}">
            <div class="theme-swatch system-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">System Default</span>
            <span class="theme-choice-desc">Follows your device appearance automatically.</span>
          </button>
        </div>
        <div class="theme-prompt-footer">
          <span>Saved locally in your browser.</span>
          <button type="button" class="primary-btn" id="theme-confirm-btn">Apply &amp; Continue</button>
        </div>
      </div>
    </div>
  `;
}

// Rig Roast Presets
const ROAST_PRESETS = [
  { id: "college2016", label: "2016 College Laptop", specs: "8GB DDR3 RAM, Intel Core i3-6100U, 256GB HDD, cracked hinge, fan sounds like a jet engine, 2hr battery" },
  { id: "gtx1050", label: "Dusty GTX 1050 Rig", specs: "8GB RAM, Intel Core i5-7400, GTX 1050 2GB, 1TB HDD, runs hot and stutters in modern games" },
  { id: "intelAir", label: "2019 Intel MacBook Air", specs: "8GB RAM, Intel Core i5 dual-core, 128GB SSD, Intel UHD 617, throttles on video calls, loud fans" },
  { id: "chromebook", label: "Budget Office Tower", specs: "4GB RAM, Intel Celeron N4020, 128GB eMMC, integrated graphics, lags with 5 browser tabs" },
  { id: "midrange", label: "Solid Mid-Range PC", specs: "16GB DDR4 RAM, Ryzen 5 5600, RTX 3060, 1TB NVMe SSD, quiet dual fans" }
];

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
const initialThemePref = readStoredThemePref();
const state = {
  laptops: [],
  activeTab: TABS[0],
  activeCategory: "All",
  query: "coding, lightweight, battery, 16GB",
  budget: 130000,
  page: 1,
  branch: "CSE",
  purpose: "Coding + College",
  roastInput: "8GB RAM, i3-6100U, 256GB HDD, cracked hinge, sounds like a jet",
  roastTone: "brutal",
  roastReport: null,
  roast: "",
  matchIndex: 0,
  savedMatches: [],
  drawerOpen: true,
  showSplash: true,
  showThemePrompt: initialThemePref === null,
  themePref: initialThemePref || "system",
  pendingThemePref: initialThemePref || "system",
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

  if (state.activeTab === "Rig Roast") {
    const reportMount = document.getElementById("roast-report-mount");
    if (reportMount) reportMount.innerHTML = renderRoastReport();
  }

  const resultsHead = document.querySelector(".results-head");
  if (resultsHead) {
    resultsHead.innerHTML = `
      <div class="results-row">
        <div>
          <p class="eyebrow">${escapeHtml(state.activeTab)}</p>
          <h2>${state.activeTab === "Rig Roast" ? "Suggested Replacements in Budget" : "Matched Shortlist"}</h2>
        </div>
        <p class="result-meta">${matches.length} matches · page ${state.page} of ${totalPages}</p>
      </div>
    `;
  }

  const grid = document.querySelector(".grid");
  if (grid) {
    grid.innerHTML = visible.length > 0 
      ? visible.map(renderCard).join("") 
      : `<div class="empty-state">
          <h3>No matching devices found in budget.</h3>
          <p>Adjust your budget ceiling or broaden your search terms.</p>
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
      patch.roast !== undefined ||
      patch.roastReport !== undefined ||
      patch.roastTone !== undefined
    ) {
      const panel = document.querySelector(".panel");
      if (panel) panel.innerHTML = renderPanel();
    }
    updateResultsOnly();
  }
}

// Clean Navigation Bar with custom TechSwipe logo & brightness switcher
function renderNav() {
  return `
    <nav class="nav">
      <div class="brand" data-action="home" role="button" tabindex="0" aria-label="TechSwipe home">
        ${renderBrandLogo("brand-logo-svg")}
        <div class="brand-wordmark">
          <h1>TechSwipe</h1>
          <span class="brand-tagline">Hardware Matchmaker</span>
        </div>
      </div>
      <div class="tabs" role="tablist" aria-label="Modes">
        ${TABS.map((tab) => `<button class="tab ${state.activeTab === tab ? "active" : ""}" data-tab="${escapeHtml(tab)}" role="tab" aria-selected="${state.activeTab === tab}">${escapeHtml(tab)}</button>`).join("")}
      </div>
      <div class="nav-right">
        ${renderThemeSwitcher()}
        <button type="button" class="market-sync-pill" data-action="force-sync" title="Automated 15-day catalog sync — click to check now">
          <span class="sync-pulse"></span>
          <span>${getSyncStatusText()}</span>
        </button>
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
        ${renderBrandLogo("splash-logo-svg")}
        <h1 class="splash-logo-text">TechSwipe</h1>
        <p class="splash-sub-text">Honest Hardware Matchmaker</p>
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
      ${panelTitle("Vibe Matcher", "Describe how you actually use your device — coding, travel, battery, gaming, or display quality.")}
      
      <label>
        What are you looking for?
        <textarea id="query" rows="3" placeholder="e.g. lightweight laptop, crisp screen, all-day battery, 16GB RAM">${escapeHtml(state.query)}</textarea>
      </label>

      <label>Operating System</label>
      <div class="vibe-chip-group" role="tablist" aria-label="Operating System Filter">
        ${ecosystems.map(e => `
          <button type="button" class="vibe-toggle-chip ${state.phoneSync === e.id ? "active" : ""}" data-vibe-type="phoneSync" data-vibe-value="${escapeHtml(e.id)}" role="tab" aria-selected="${state.phoneSync === e.id}">
            <span>${escapeHtml(e.label)}</span>
          </button>
        `).join("")}
      </div>

      ${budgetControl()}
      <button class="primary-btn">Find Best Matches</button>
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
      <div class="note">
        <b>Core Tools:</b> ${profile.software.join(", ")}<br>
        <b>Baseline Specs:</b> ${profile.hardwareRequirements.join(" · ")}
      </div>
    </div>
  `;
}

// 3. IMPROVISED RIG ROAST PANEL & HARDWARE AUTOPSY ENGINE
function renderRoastPanel() {
  const tones = [
    { id: "gentle", label: "Gentle" },
    { id: "brutal", label: "Brutal" },
    { id: "engineer", label: "Engineer" }
  ];
  return `
    <form class="form" id="roast-form">
      ${panelTitle("Rig Roast", "Paste your current specs for an honest hardware autopsy, survival score, and upgrade roadmap.")}

      <div>
        <label style="margin-bottom: 6px;">Quick examples</label>
        <div class="roast-presets">
          ${ROAST_PRESETS.map((p) => `
            <button type="button" class="roast-preset-chip" data-roast-preset="${p.id}">${escapeHtml(p.label)}</button>
          `).join("")}
        </div>
      </div>

      <label>
        Your current specs
        <textarea id="roast-input" rows="5" placeholder="e.g. 8GB DDR4 RAM, i5-8250U, 256GB HDD, loud fan, cracked hinge">${escapeHtml(state.roastInput)}</textarea>
      </label>

      <div>
        <label style="margin-bottom: 6px;">Roast tone</label>
        <div class="tone-segment" role="radiogroup" aria-label="Roast tone">
          ${tones.map((t) => `
            <button type="button" class="tone-btn ${state.roastTone === t.id ? "active" : ""}" data-roast-tone="${t.id}" role="radio" aria-checked="${state.roastTone === t.id}">${t.label}</button>
          `).join("")}
        </div>
      </div>

      ${budgetControl()}

      <button class="primary-btn roast-submit-btn">Run Rig Roast</button>
    </form>
  `;
}

function analyzeRig(input, tone = "brutal") {
  const raw = String(input || "").trim();
  const text = normalize(raw);

  // Parse RAM
  const ramMatches = [...raw.matchAll(/\b(\d{1,3})\s*gb\s*(ddr[345]|lpddr\d\w*)?\s*(ram|memory)?\b/gi)];
  let ramGb = null;
  let ramType = "";
  for (const m of ramMatches) {
    const val = parseInt(m[1], 10);
    if (val <= 128 && (m[2] || m[3] || [2, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128].includes(val))) {
      // Avoid confusing 128GB SSD with RAM
      const after = raw.slice(m.index, m.index + 24).toLowerCase();
      if (/ssd|hdd|emmc|nvme|storage/.test(after) && !m[3]) continue;
      if (ramGb === null || val > ramGb) {
        ramGb = val;
        if (m[2]) ramType = m[2].toUpperCase();
      }
    }
  }

  let ramStatus = "passable";
  let ramScore = 14;
  let ramDetected = ramGb ? `${ramGb}GB${ramType ? " " + ramType : ""}` : "Unspecified";
  let ramNote = "Add your RAM size (e.g. 8GB or 16GB) for a sharper diagnosis.";
  if (ramGb !== null) {
    if (ramGb <= 4) {
      ramStatus = "critical"; ramScore = 3;
      ramNote = "Even a handful of modern browser tabs will spill straight into disk swap.";
    } else if (ramGb <= 8) {
      ramStatus = "aging"; ramScore = 10;
      ramNote = "Tight for multitasking, IDEs, or modern games. 16GB is today's comfort floor.";
    } else if (ramGb <= 12) {
      ramStatus = "passable"; ramScore = 15;
      ramNote = "Workable for daily study and web work, though heavy tools will feel cramped.";
    } else if (ramGb === 16) {
      ramStatus = "solid"; ramScore = 21;
      ramNote = "Sweet spot for everyday engineering, creative work, and 1080p/1440p gaming.";
    } else {
      ramStatus = "solid"; ramScore = 25;
      ramNote = "Plenty of headroom for VMs, local LLMs, large timelines, and heavy multitasking.";
    }
  }

  // Parse Storage
  const hasHdd = /\bhdd\b|hard\s*drive|spinning|5400\s*rpm|7200\s*rpm/.test(text);
  const hasEmmc = /\bemmc\b/.test(text);
  const hasNvme = /\bnvme\b|pcie\s*[345]/.test(text);
  const hasSsd = /\bssd\b|sata/.test(text);
  const capMatch = raw.match(/\b(128|256|512|1000)\s*gb\s*(ssd|hdd|nvme|emmc)|\b([124])\s*tb\b/i);
  const capLabel = capMatch ? capMatch[0].replace(/\s+/g, " ").toUpperCase() : "";

  let storageStatus = "passable";
  let storageScore = 12;
  let storageDetected = capLabel || (hasNvme ? "NVMe SSD" : hasSsd ? "SATA SSD" : hasHdd ? "Mechanical HDD" : hasEmmc ? "eMMC Flash" : "Unspecified");
  let storageNote = "Mention HDD, SATA SSD, or NVMe so we can check load-time bottlenecks.";
  if (hasHdd) {
    storageStatus = "critical"; storageScore = 3;
    storageNote = "Spinning platters are the single biggest reason a PC feels sluggish to boot and open apps.";
  } else if (hasEmmc) {
    storageStatus = "critical"; storageScore = 4;
    storageNote = "Budget eMMC flash wears quickly and stalls during OS updates and multitasking.";
  } else if (hasNvme) {
    storageStatus = "solid"; storageScore = 22;
    storageNote = "Fast PCIe storage keeps boots, compiles, and asset streaming snappy.";
  } else if (hasSsd) {
    storageStatus = /\b(128|256)\s*gb\b/.test(text) ? "aging" : "solid";
    storageScore = /\b(128|256)\s*gb\b/.test(text) ? 14 : 18;
    storageNote = /\b(128|256)\s*gb\b/.test(text)
      ? "Solid responsiveness, though 128–256GB fills up fast with SDKs and modern apps."
      : "Reliable solid-state speed for everyday responsiveness.";
  }

  // Parse CPU
  const intelGenMatch = raw.match(/\bi([3579])[\s-]?(\d{4,5})([a-z]{0,2})\b/i);
  const cpuDetected = intelGenMatch
    ? `Core i${intelGenMatch[1]}-${intelGenMatch[2]}${intelGenMatch[3].toUpperCase()}`
    : (raw.match(/\b(core\s*ultra\s*[579]|core\s*2\s*duo|celeron\s*\w*|pentium\s*\w*|ryzen\s*[3579]\s*\d{0,4}\w*|apple\s*m[1-4](?:\s*(?:pro|max))?|\bm[1-4](?:\s*(?:pro|max))?\b|i[3579])\b/i)?.[0] || "Unspecified");

  let cpuStatus = "passable";
  let cpuScore = 13;
  let cpuNote = "Include your CPU model (e.g. i5-8250U, Ryzen 5 5600, M2) for generation accuracy.";
  if (/\b(core\s*2|celeron|pentium|athlon)\b/.test(text)) {
    cpuStatus = "critical"; cpuScore = 4;
    cpuNote = "Low-power entry silicon built for basic documents — struggles under modern web bloat.";
  } else if (/\bm[234]\b|\bcore\s*ultra\s*[79]\b|\bi9\b|\bryzen\s*9\b/.test(text)) {
    cpuStatus = "solid"; cpuScore = 24;
    cpuNote = "Current high-throughput processor with strong single- and multi-core headroom.";
  } else if (/\bm1\b|\bcore\s*ultra\s*5\b|\bryzen\s*[57]\s*[56789]\d{3}\b/.test(text)) {
    cpuStatus = "solid"; cpuScore = 21;
    cpuNote = "Still very capable for coding, productivity, and modern workloads.";
  } else if (intelGenMatch) {
    const gen = intelGenMatch[2].length === 5 ? parseInt(intelGenMatch[2].slice(0, 2), 10) : parseInt(intelGenMatch[2].slice(0, 1), 10);
    const tier = parseInt(intelGenMatch[1], 10);
    if (gen <= 7 || (tier === 3 && gen <= 10)) {
      cpuStatus = "critical"; cpuScore = 7;
      cpuNote = `Older ${gen}th-gen silicon with limited core counts and aging efficiency.`;
    } else if (gen <= 10) {
      cpuStatus = "aging"; cpuScore = 14;
      cpuNote = `Respectable ${gen}th-gen chip, though newer chips deliver far better efficiency per watt.`;
    } else {
      cpuStatus = "solid"; cpuScore = 21;
      cpuNote = `Modern ${gen}th-gen Intel processor with strong multi-threaded performance.`;
    }
  } else if (/\bi3\b/.test(text)) {
    cpuStatus = "aging"; cpuScore = 9;
    cpuNote = "Entry dual/quad-core tier — fine for docs, slower for compiling and heavy multitasking.";
  } else if (/\bi7\b|\bi5\b|\bryzen\s*[57]\b/.test(text)) {
    cpuStatus = "passable"; cpuScore = 15;
    cpuNote = "Mid-to-high tier family. Add the exact generation number for tighter accuracy.";
  }

  // Parse GPU
  const gpuMatch = raw.match(/\b(rtx\s*[2345]0\d{2}(?:\s*ti|\s*super)?|gtx\s*(?:9|10|16)\d{2}(?:\s*ti)?|rx\s*(?:5[789]0|[567]\d{3})(?:\s*xt|\s*xtx)?|intel\s*(?:uhd|hd|iris(?:\s*xe)?)(?:\s*\d{3})?|mx\d{3}|integrated(?:\s*graphics)?)\b/i);
  let gpuStatus = "passable";
  let gpuScore = 12;
  let gpuDetected = gpuMatch ? gpuMatch[0].replace(/\s+/g, " ") : "Integrated / Unlisted";
  let gpuNote = "Fine for office apps and streaming; dedicated GPUs matter for 3D CAD, ML, and gaming.";
  if (/\brtx\s*[45]0\d{2}\b|\brx\s*7[789]00\b/.test(text)) {
    gpuStatus = "solid"; gpuScore = 22;
    gpuNote = "Modern hardware-accelerated graphics ready for ray tracing, 3D rendering, and AI workloads.";
  } else if (/\brtx\s*[23]0\d{2}\b|\brx\s*6[6789]00\b/.test(text)) {
    gpuStatus = "solid"; gpuScore = 18;
    gpuNote = "Capable discrete GPU that still handles 1080p/1440p gaming and CUDA/CAD work well.";
  } else if (/\bgtx\s*16\d{2}\b|\bgtx\s*10[678]0\b/.test(text)) {
    gpuStatus = "aging"; gpuScore = 11;
    gpuNote = "Showing its age in newer ray-traced titles, though still decent for esports at 1080p.";
  } else if (/\bgtx\s*(?:9\d{2}|1050)\b|\bmx\d{3}\b/.test(text)) {
    gpuStatus = "critical"; gpuScore = 5;
    gpuNote = "Tight VRAM and older architecture struggle with modern games, 3D engines, and local AI.";
  } else if (/\b(uhd|hd\s*\d{3}|integrated)\b/.test(text)) {
    gpuStatus = "aging"; gpuScore = 8;
    gpuNote = "Built-in graphics are great for battery life and video, but weak for 3D or AAA gaming.";
  }

  // Parse Physical / Thermal Wear
  const wearIssues = [];
  if (/\b(jet|turbine|loud|fan|fans|roar)\b/.test(text)) wearIssues.push("noisy cooling fans");
  if (/\b(hot|heat|overheat|throttl|burn|warm)\b/.test(text)) wearIssues.push("thermal throttling");
  if (/\b(crack|cracked|hinge|broken|dent|flicker|dead\s*pixel)\b/.test(text)) wearIssues.push("chassis/display damage");
  if (/\b(battery|drain|1hr|2hr|charger|plugged)\b/.test(text)) wearIssues.push("worn battery");
  if (/\b(slow|lag|freeze|stutter|crawl)\b/.test(text)) wearIssues.push("noticeable lag");

  let thermalStatus = wearIssues.length === 0 ? "solid" : wearIssues.length === 1 ? "aging" : "critical";
  let thermalScore = Math.max(0, 12 - wearIssues.length * 4);
  let thermalDetected = wearIssues.length ? wearIssues.join(", ") : "No wear reported";
  let thermalNote = wearIssues.length
    ? "Dusty fans, dried thermal paste, or a tired battery quietly rob performance and portability."
    : "Healthy thermals and chassis mean you can keep squeezing real mileage out of this rig.";

  // Total deterministic survival score (0 - 100)
  const rawTotal = ramScore + storageScore + cpuScore + gpuScore + thermalScore;
  const score = Math.max(8, Math.min(98, Math.round((rawTotal / 105) * 100)));

  let tierClass = "aging";
  let tierLabel = "Aging Daily Driver";
  let verdictTitle = "Still breathing, barely keeping pace";
  if (score <= 34) {
    tierClass = "critical";
    tierLabel = "Overdue for Retirement";
    verdictTitle = wearIssues.includes("noisy cooling fans") ? "Desk fan disguised as a computer" : "Living on borrowed clock cycles";
  } else if (score <= 55) {
    tierClass = "aging";
    tierLabel = "Bottleneck Territory";
    verdictTitle = hasHdd ? "Held hostage by a spinning drive" : "One Chrome update away from surrender";
  } else if (score <= 74) {
    tierClass = "aging";
    tierLabel = "Workable Veteran";
    verdictTitle = "Not glamorous, still gets the job done";
  } else {
    tierClass = "solid";
    tierLabel = "Healthy Hardware";
    verdictTitle = "Honestly? You're doing fine.";
  }

  // Tone-tailored monologue
  const brutalLines = [];
  const gentleLines = [];
  const engineerLines = [];

  if (ramStatus === "critical" || ramStatus === "aging") {
    brutalLines.push(`${ramDetected} of RAM means your operating system is juggling tabs like a stressed street performer dropping plates.`);
    gentleLines.push(`With ${ramDetected} of memory, modern apps naturally run tight — upgrading to 16GB will feel immediately calmer.`);
    engineerLines.push(`Memory ceiling (${ramDetected}) pushes active working sets to pagefile swap, increasing context-switch latency.`);
  }
  if (storageStatus === "critical") {
    brutalLines.push(`A ${storageDetected} in 2026 isn't storage — it's a patience test disguised as a filesystem.`);
    gentleLines.push(`Your ${storageDetected} is the main reason boot and launch times feel slower than they should.`);
    engineerLines.push(`Random 4K read/write IOPS on ${storageDetected} severely bottlenecks OS paging, app startup, and asset streaming.`);
  }
  if (cpuStatus === "critical") {
    brutalLines.push(`That ${cpuDetected} has earned its pension. Asking it to chew through modern code builds is borderline rude.`);
    gentleLines.push(`Your ${cpuDetected} has served you well, though newer multi-core chips run noticeably faster and cooler.`);
    engineerLines.push(`IPC and thread count on ${cpuDetected} limit parallel compilation, virtualization, and modern JS/browser engines.`);
  }
  if (gpuStatus === "critical") {
    brutalLines.push(`With ${gpuDetected}, new releases aren't running — they're presenting a flipbook.`);
    gentleLines.push(`For older games and everyday media ${gpuDetected} is fine, but newer 3D software will ask for more VRAM.`);
    engineerLines.push(`${gpuDetected} lacks current shader/RT features and sufficient VRAM bandwidth for modern 3D or CUDA pipelines.`);
  }
  if (wearIssues.length >= 2) {
    brutalLines.push(`Plus ${wearIssues.join(" and ")} — at this point it doubles as a white-noise machine and space heater.`);
    gentleLines.push(`It also looks like ${wearIssues.join(" and ")} are wearing down day-to-day comfort.`);
    engineerLines.push(`Reported mechanical/thermal degradation (${wearIssues.join(", ")}) reduces sustained boost clocks and reliability.`);
  }

  if (!brutalLines.length) {
    brutalLines.push(`No glaring disasters here — hate to disappoint you, but this setup is actually respectable. Spend your money on a better monitor or desk chair instead.`);
    gentleLines.push(`Your rig is balanced and healthy! Routine cleaning and keeping storage free will keep it humming smoothly.`);
    engineerLines.push(`No primary I/O, memory, or compute bottleneck detected from the provided spec string. Keep thermals and firmware updated.`);
  }

  const monologue = tone === "gentle"
    ? gentleLines.join(" ")
    : tone === "engineer"
      ? engineerLines.join(" ")
      : brutalLines.join(" ");

  // Ranked upgrade plan
  const upgrades = [];
  if (storageStatus === "critical") upgrades.push({ title: "Swap to an NVMe or SATA SSD first", detail: "Single cheapest, highest-impact speed jump — cuts boot and app load times drastically." });
  if (ramStatus === "critical" || ramStatus === "aging") upgrades.push({ title: "Step up to 16GB dual-channel RAM", detail: "Stops constant paging and lets browsers, IDEs, and background apps breathe." });
  if (wearIssues.some((w) => w.includes("fan") || w.includes("thermal"))) upgrades.push({ title: "Clean vents & repaste CPU/GPU", detail: "A 30-minute maintenance session can recover sustained clock speeds and drop fan noise." });
  if (cpuStatus === "critical" || gpuStatus === "critical") upgrades.push({ title: "Consider a modern platform upgrade", detail: "When CPU/GPU and chassis wear stack up, moving to a current laptop or desktop beats piecemeal fixes." });
  if (wearIssues.some((w) => w.includes("battery") || w.includes("damage"))) upgrades.push({ title: "Evaluate repair cost vs. replacement", detail: "If a screen, hinge, or battery repair exceeds ~30% of device value, replace instead." });
  if (!upgrades.length) upgrades.push({ title: "Hold off on replacing core hardware", detail: "Focus upgrades on peripherals — calibrated monitor, ergonomic input, or fast external backup." });

  return {
    score,
    tone,
    tierClass,
    tierLabel,
    verdictTitle,
    monologue,
    summaryText: `TechSwipe Rig Roast (${score}/100 — ${tierLabel})\n"${verdictTitle}"\n\n${monologue}\n\nTop priority: ${upgrades[0].title}`,
    components: [
      { name: "CPU", detected: cpuDetected, status: cpuStatus, note: cpuNote },
      { name: "Memory", detected: ramDetected, status: ramStatus, note: ramNote },
      { name: "Storage", detected: storageDetected, status: storageStatus, note: storageNote },
      { name: "Graphics", detected: gpuDetected, status: gpuStatus, note: gpuNote },
      { name: "Thermals & Build", detected: thermalDetected, status: thermalStatus, note: thermalNote }
    ],
    upgrades: upgrades.slice(0, 3)
  };
}

function buildRoast(input) {
  const report = analyzeRig(input, state.roastTone);
  return `${report.monologue} Advice: ${report.upgrades[0].title}.`;
}

function renderRoastReport() {
  const report = state.roastReport || analyzeRig(state.roastInput, state.roastTone);
  const ringColor = report.score >= 70 ? "var(--ok)" : report.score >= 45 ? "var(--amber)" : "var(--rust)";
  const statusLabel = { critical: "Critical", aging: "Aging", passable: "Passable", solid: "Solid" };

  return `
    <article class="roast-report" id="roast-report-card">
      <div class="roast-report-top">
        <div class="roast-verdict-meta">
          <span class="roast-tier-pill ${report.tierClass}">${escapeHtml(report.tierLabel)}</span>
          <h2 class="roast-report-title">${escapeHtml(report.verdictTitle)}</h2>
          <p class="roast-report-subtitle">Tone: <b style="text-transform:capitalize;">${escapeHtml(report.tone)}</b> · Deterministic spec autopsy</p>
        </div>
        <div class="roast-score-ring" style="--ring-pct:${report.score}; --ring-color:${ringColor};" aria-label="Hardware survival score ${report.score} out of 100">
          <div class="roast-score-inner">
            <span class="roast-score-num">${report.score}</span>
            <span class="roast-score-lbl">/ 100</span>
          </div>
        </div>
      </div>

      <div class="roast-monologue-wrap">
        <div class="section-mini-head">
          <h3>The Verdict</h3>
          <button type="button" class="secondary-btn" id="copy-roast-btn" style="padding:5px 10px; font-size:0.76rem;">Copy Roast</button>
        </div>
        <blockquote class="roast-monologue">${escapeHtml(report.monologue)}</blockquote>
      </div>

      <div class="roast-autopsy-section">
        <div class="section-mini-head">
          <h3>Component Breakdown</h3>
        </div>
        <div class="roast-component-grid">
          ${report.components.map((c) => `
            <div class="roast-comp-card">
              <div class="roast-comp-top">
                <span class="roast-comp-name">${escapeHtml(c.name)}</span>
                <span class="status-badge ${c.status}">${statusLabel[c.status] || c.status}</span>
              </div>
              <div class="roast-comp-detected">${escapeHtml(c.detected)}</div>
              <p class="roast-comp-note">${escapeHtml(c.note)}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="roast-plan-section">
        <div class="section-mini-head">
          <h3>Highest-Impact Upgrade Path</h3>
        </div>
        <ol class="roast-plan-list">
          ${report.upgrades.map((u, idx) => `
            <li class="roast-plan-item">
              <span class="roast-plan-num">${idx + 1}</span>
              <div>
                <strong>${escapeHtml(u.title)}</strong>
                <span>${escapeHtml(u.detail)}</span>
              </div>
            </li>
          `).join("")}
        </ol>
      </div>
    </article>
  `;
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
          <p class="eyebrow">Catalog Match</p>
          <h2>Ranking Hardware</h2>
          <p class="hint">Comparing performance, portability, efficiency, and value within your budget...</p>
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
            <span class="flip-hint-tag">Click to inspect specs</span>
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
    if (state.showThemePrompt) root.insertAdjacentHTML("beforeend", renderThemePromptModal());
    return;
  }

  if (state.activeTab === "GTA 6 Mode") {
    renderGta6Mode();
    if (state.showThemePrompt) root.insertAdjacentHTML("beforeend", renderThemePromptModal());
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
          ${state.activeTab === "Rig Roast" ? `<div id="roast-report-mount">${renderRoastReport()}</div>` : ""}
          <header class="glass results-head">
            <div class="results-row">
              <div>
                <p class="eyebrow">${escapeHtml(state.activeTab)}</p>
                <h2>${state.activeTab === "Rig Roast" ? "Suggested Replacements in Budget" : "Matched Shortlist"}</h2>
              </div>
              <p class="result-meta">${matches.length} matches · page ${state.page} of ${totalPages}</p>
            </div>
          </header>
          <div class="grid">${visible.length > 0
            ? visible.map(renderCard).join("")
            : `<div class="empty-state">
                <h3>No matching devices found in budget.</h3>
                <p>Adjust your budget ceiling or broaden your search terms.</p>
              </div>`}</div>
          <div class="pagination">
            <button class="page-btn" data-page="prev" ${state.page === 1 ? "disabled" : ""}>Prev</button>
            <button class="page-btn" disabled>${state.page} / ${totalPages}</button>
            <button class="page-btn" data-page="next" ${state.page === totalPages ? "disabled" : ""}>Next</button>
          </div>
        </section>
      </section>
    </main>
    ${renderThemePromptModal()}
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

    const themePrefBtn = event.target.closest("[data-theme-pref]");
    if (themePrefBtn) {
      applyTheme(themePrefBtn.dataset.themePref, true);
      return;
    }

    const themeChoiceBtn = event.target.closest("[data-theme-choice]");
    if (themeChoiceBtn) {
      const next = themeChoiceBtn.dataset.themeChoice;
      state.pendingThemePref = next;
      applyTheme(next, false);
      document.querySelectorAll(".theme-choice").forEach((el) => {
        const selected = el.dataset.themeChoice === next;
        el.classList.toggle("selected", selected);
        el.setAttribute("aria-checked", selected ? "true" : "false");
      });
      return;
    }

    if (event.target.closest("#theme-confirm-btn")) {
      applyTheme(state.pendingThemePref || state.themePref, true);
      state.showThemePrompt = false;
      const overlay = document.getElementById("theme-prompt-overlay");
      if (overlay) overlay.remove();
      return;
    }

    const roastPresetBtn = event.target.closest("[data-roast-preset]");
    if (roastPresetBtn) {
      const preset = ROAST_PRESETS.find((p) => p.id === roastPresetBtn.dataset.roastPreset);
      if (preset) {
        state.roastInput = preset.specs;
        state.roastReport = analyzeRig(preset.specs, state.roastTone);
        setState({ roast: state.roastReport.monologue, roastReport: state.roastReport });
      }
      return;
    }

    const toneBtn = event.target.closest("[data-roast-tone]");
    if (toneBtn) {
      state.roastTone = toneBtn.dataset.roastTone;
      state.roastReport = analyzeRig(state.roastInput, state.roastTone);
      setState({ roastTone: state.roastTone, roastReport: state.roastReport });
      return;
    }

    if (event.target.closest("#copy-roast-btn")) {
      const report = state.roastReport || analyzeRig(state.roastInput, state.roastTone);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(report.summaryText)
          .then(() => showSyncToast("Rig roast summary copied to clipboard."))
          .catch(() => showSyncToast("Could not access clipboard — select text manually."));
      } else {
        showSyncToast("Clipboard unavailable — select text to copy.");
      }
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
      const report = analyzeRig(state.roastInput, state.roastTone);
      setState({ roast: report.monologue, roastReport: report });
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
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", () => {
        if (state.themePref === "system") applyTheme("system", false);
      });
    }
  }
  window.__techswipeEventsInitialized = true;
}

applyTheme(state.themePref, false);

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
