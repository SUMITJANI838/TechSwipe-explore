// TechSwipe — Editorial Hardware Buying Guide
// Homepage redesigned for trustworthiness, clear hierarchy, plain language, and scannable comparison.

const TABS = ["Matchmaker", "Engineering", "Rig Roast", "Match Mode", "GTA 6 Mode"];
const CATEGORIES = ["All", "Laptops", "Smartphones", "Tablets", "Audio", "PC & GPUs", "Consoles & Handhelds", "Wearables", "Monitors"];
const PAGE_SIZE = 6;
const USD_TO_INR = 83;
const PRICE_CHECKED_DATE = "Dec 2026";
const REPO_URL = "https://github.com/SUMITJANI838/TechSwipe-explore";

// 15-Day Sync Storage Keys (kept for data compatibility)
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
    try { localStorage.setItem(THEME_STORAGE_KEY, safePref); } catch (e) {}
  }
  document.querySelectorAll(".theme-btn").forEach((btn) => {
    const isActive = btn.dataset.themePref === safePref;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

// Verified Wikimedia Commons local product photos (saved in ./images/).
// Strictly switches on item.category FIRST so non-laptops can NEVER receive a laptop photo.
function getProductImage(item) {
  const name = normalize(item.name);
  const brand = normalize(item.brand);
  const cat = normalize(item.category);
  const credit = "Wikimedia Commons (CC BY-SA)";

  switch (cat) {
    case "laptops":
      if (name.includes("macbook air 15") || (name.includes("macbook") && name.includes("m3"))) {
        return { src: "./images/macbook-air-midnight.jpg", credit };
      }
      if (name.includes("macbook")) {
        return { src: "./images/macbook-air-starlight.jpg", credit };
      }
      if (name.includes("surface laptop")) {
        return { src: "./images/surface-laptop-7.jpg", credit };
      }
      if (name.includes("zenbook")) {
        return { src: "./images/asus-zenbook.jpg", credit };
      }
      if (/rog|zephyrus|tuf|loq|nitro|omen|victus|katana|alienware|blade|legion|g15|predator/.test(name)) {
        return { src: "./images/rog-zephyrus.jpg", credit };
      }
      return { src: "./images/thinkpad.png", credit };

    case "smartphones":
      if (name.includes("iphone") || brand === "apple") {
        return { src: "./images/iphone-15-pro.jpg", credit };
      }
      if (name.includes("pixel") || name.includes("nothing") || name.includes("rog phone") || name.includes("xiaomi") || name.includes("oneplus") || name.includes("vivo") || name.includes("poco")) {
        return { src: "./images/pixel-9.jpg", credit };
      }
      return { src: "./images/galaxy-s24.jpg", credit };

    case "tablets":
      return { src: "./images/ipad-pro.jpg", credit };

    case "audio":
      if (/earbud|earphone|airpods pro|airpods 4|wf-1000|se215|buds/.test(name)) {
        return { src: "./images/airpods-pro.jpg", credit };
      }
      return { src: "./images/headphones.jpg", credit };

    case "pc & gpus":
      if (/player|cyberpowerpc|desktop|tower|workstation|gaming pc/.test(name)) {
        return { src: "./images/desktop-pc.jpg", credit };
      }
      return { src: "./images/gpu-card.jpg", credit };

    case "consoles & handhelds":
      if (/switch|steam deck|ally|legion go|portal/.test(name)) {
        return { src: "./images/handheld-console.jpg", credit };
      }
      return { src: "./images/ps5-console.jpg", credit };

    case "wearables":
      if (name.includes("apple watch") || brand === "apple") {
        return { src: "./images/apple-watch-ultra.jpg", credit };
      }
      return { src: "./images/smartwatch-round.jpg", credit };

    case "monitors":
      return { src: "./images/monitor.jpg", credit };

    default:
      return { src: "./images/desktop-pc.jpg", credit };
  }
}

// Honest retailer lookup (real working India retailer search links, no fake checkout URLs)
function getRetailerInfo(item) {
  const brand = normalize(item.brand);
  const query = encodeURIComponent(item.name || "");
  if (item.priceRetailer === "Flipkart") {
    return {
      name: "Flipkart",
      url: `https://www.flipkart.com/search?q=${query}`,
      altName: "Croma",
      altUrl: `https://www.croma.com/searchB?q=${query}%3Arelevance`
    };
  }
  if (item.priceRetailer === "Amazon India") {
    return {
      name: "Amazon India",
      url: `https://www.amazon.in/s?k=${query}`,
      altName: "Croma",
      altUrl: `https://www.croma.com/searchB?q=${query}%3Arelevance`
    };
  }
  if (brand === "apple") {
    return {
      name: "Apple India",
      url: `https://www.apple.com/in/search/${query}`,
      altName: "Amazon India",
      altUrl: `https://www.amazon.in/s?k=${query}`
    };
  }
  const useCroma = ((item.id || 0) % 2) === 0;
  if (useCroma) {
    return {
      name: "Croma",
      url: `https://www.croma.com/searchB?q=${query}%3Arelevance`,
      altName: "Amazon India",
      altUrl: `https://www.amazon.in/s?k=${query}`
    };
  }
  return {
    name: "Amazon India",
    url: `https://www.amazon.in/s?k=${query}`,
    altName: "Croma",
    altUrl: `https://www.croma.com/searchB?q=${query}%3Arelevance`
  };
}

// Honest rounded India price formatting (never fake-precise ₹1,07,817 without source)
function getPriceInrValue(item) {
  if (typeof item.priceInr === "number" && item.priceInr > 0) return item.priceInr;
  return Math.round((item.price * USD_TO_INR) / 500) * 500;
}

function getPriceDisplay(item) {
  const verified = typeof item.priceInr === "number" && item.priceInr > 0;
  const formatted = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(getPriceInrValue(item));
  return {
    text: verified ? formatted : `~${formatted}`,
    checked: item.priceChecked || PRICE_CHECKED_DATE,
    verified,
    note: item.priceNote || (verified ? "Verified India retailer listing" : "Estimated INR equivalent from USD MSRP")
  };
}

// Physical specs lookup (weight, battery Wh/mAh, ports, best-for / not-ideal-for)
function getHardwareMeta(item) {
  const n = normalize(item.name);
  const c = normalize(item.category);

  const exact = [
    { match: "macbook air 15 m3", weight: "1.51 kg", battery: "66.5 Wh (up to 18h)", ports: "MagSafe 3, 2× Thunderbolt / USB 4, 3.5mm jack", notIdeal: "Heavy 3D CAD, multi-monitor setups without adapters" },
    { match: "macbook air 13 m2", weight: "1.24 kg", battery: "52.6 Wh (up to 18h)", ports: "MagSafe 3, 2× Thunderbolt / USB 4, 3.5mm jack", notIdeal: "Users needing 512GB+ storage or dual external displays" },
    { match: "macbook pro 14 m4 pro", weight: "1.60 kg", battery: "72.4 Wh (up to 22h)", ports: "3× Thunderbolt 5, HDMI, SDXC, MagSafe 3, 3.5mm", notIdeal: "Budget buyers or Windows-only CAD software" },
    { match: "macbook pro 16", weight: "2.15 kg", battery: "100 Wh (up to 24h)", ports: "3× Thunderbolt, HDMI, SDXC, MagSafe 3, 3.5mm", notIdeal: "Frequent tight-desk travel or budget builds" },
    { match: "surface laptop 7", weight: "1.34 kg", battery: "54 Wh (up to 20h)", ports: "2× USB4, 1× USB-A 3.1, Surface Connect, 3.5mm", notIdeal: "Legacy x86-only drivers or heavy discrete-GPU gaming" },
    { match: "surface pro 11", weight: "895 g", battery: "53 Wh (up to 14h)", ports: "2× USB4 Type-C, Surface Connect, Keyboard port", notIdeal: "Lap typing without paying extra for the keyboard cover" },
    { match: "zenbook 14 oled", weight: "1.20 kg", battery: "75 Wh (up to 15h)", ports: "2× Thunderbolt 4, 1× USB-A, HDMI 2.1, 3.5mm", notIdeal: "Dedicated-GPU gaming or RAM upgrades later" },
    { match: "yoga slim 7x", weight: "1.28 kg", battery: "70 Wh (up to 18h)", ports: "3× USB4 Type-C (no USB-A or HDMI)", notIdeal: "Anyone needing built-in HDMI/USB-A without dongles" },
    { match: "inspiron 16 plus", weight: "1.90 kg", battery: "64 Wh (up to 10h)", ports: "1× Thunderbolt 4, 2× USB-A, HDMI 2.1, SD slot, 3.5mm", notIdeal: "Daily one-hand carry or ultralight commuting" },
    { match: "swift go 14 oled", weight: "1.32 kg", battery: "65 Wh (up to 11h)", ports: "2× USB4, 2× USB-A, HDMI 2.1, microSD, 3.5mm", notIdeal: "Demanding AAA gaming or all-day unplugged marathons" },
    { match: "thinkpad x1 carbon", weight: "1.09 kg", battery: "57 Wh (up to 15h)", ports: "2× Thunderbolt 4, 2× USB-A, HDMI 2.1, 3.5mm", notIdeal: "GPU rendering or budget-conscious buyers" },
    { match: "oneplus open", weight: "239 g", battery: "4,805 mAh (67W fast charge)", ports: "USB-C (USB 3.2), dual nano-SIM", notIdeal: "Users wanting wireless charging or IP68 water resistance" },
    { match: "iphone 16 pro max", weight: "227 g", battery: "4,685 mAh (~29h video)", ports: "USB-C (USB 3, 10Gbps), MagSafe wireless", notIdeal: "One-handed use or tight budgets" },
    { match: "galaxy s25 ultra", weight: "218 g", battery: "5,000 mAh (45W wired)", ports: "USB-C (USB 3.2), S-Pen slot", notIdeal: "Small-pocket or compact phone preference" },
    { match: "galaxy s24 ultra", weight: "232 g", battery: "5,000 mAh (45W wired)", ports: "USB-C (USB 3.2), S-Pen slot", notIdeal: "One-handed comfort or compact carry" }
  ];

  const hit = exact.find((e) => n.includes(e.match));
  if (hit) {
    return {
      weight: hit.weight,
      battery: hit.battery,
      ports: hit.ports,
      bestFor: (item.idealFor || []).slice(0, 3).join(", ") || item.category,
      notIdeal: hit.notIdeal
    };
  }

  // Honest category-typical fallback ranges clearly marked
  const fallbacks = {
    "laptops": {
      weight: /16|17|18|omen|legion|alienware|scar|helios|nitro|g15|loq|victus|katana/.test(n) ? "~2.2 – 2.7 kg" : "~1.3 – 1.6 kg",
      battery: /16|17|18|omen|legion|alienware|scar|helios|nitro|g15|loq|victus|katana/.test(n) ? "~70 – 90 Wh (5–7h)" : "~55 – 72 Wh (10–14h)",
      ports: "USB-C / Thunderbolt, USB-A, HDMI, 3.5mm (varies by SKU)",
      notIdeal: "Check exact SKU port & battery specs with retailer before buying"
    },
    "smartphones": {
      weight: /fold|open/.test(n) ? "~240 g" : "~185 – 220 g",
      battery: "~4,500 – 5,500 mAh",
      ports: "USB-C, Dual-SIM / eSIM",
      notIdeal: "Check 5G band support and charger-in-box status in India"
    },
    "tablets": {
      weight: /13|14|ultra/.test(n) ? "~580 – 720 g" : "~460 – 520 g",
      battery: "~28 – 42 Wh (~10h)",
      ports: "USB-C (stylus/keyboard sold separately on most models)",
      notIdeal: "Replacing a full laptop for heavy IDE or desktop workflows"
    },
    "audio": {
      weight: /earbud|airpods pro|airpods 4|wf-1000|se215/.test(n) ? "~5–6 g/bud" : "~250 – 385 g",
      battery: /earbud|airpods pro|airpods 4|wf-1000/.test(n) ? "~6h (+24h case)" : "~25 – 35h playback",
      ports: "USB-C charging (Bluetooth + multipoint on most wireless)",
      notIdeal: "Check codec support (LDAC/AAC/aptX) for your phone"
    },
    "pc & gpus": {
      weight: /pc|build|player|tower/.test(n) ? "~10 – 14 kg" : "~1.2 – 2.2 kg (card)",
      battery: "Wall powered (PSU required)",
      ports: "DisplayPort 1.4/2.1, HDMI 2.1",
      notIdeal: "Portability — desktop-only hardware"
    },
    "consoles & handhelds": {
      weight: /switch|steam deck|ally|legion go|portal/.test(n) ? "~420 – 850 g" : "~3.2 – 4.5 kg",
      battery: /switch|steam deck|ally|legion go|portal/.test(n) ? "~40 – 80 Wh (2–6h)" : "Wall powered (AC)",
      ports: "USB-C / HDMI 2.1 (varies by model)",
      notIdeal: "Check regional warranty and digital vs disc game library"
    },
    "wearables": {
      weight: "~32 – 65 g",
      battery: /garmin|amazfit/.test(n) ? "~10 – 20 days" : "~1.5 – 3 days",
      ports: "Magnetic / proprietary wireless puck",
      notIdeal: "Check iOS vs Android pairing compatibility before ordering"
    },
    "monitors": {
      weight: "~5 – 9 kg (with stand)",
      battery: "Wall powered (AC)",
      ports: "HDMI 2.1, DisplayPort 1.4/2.1, USB-C hub",
      notIdeal: "Desk depth & GPU bandwidth check needed for 4K 240Hz"
    }
  };
  const fb = fallbacks[c] || fallbacks["laptops"];
  return {
    weight: fb.weight,
    battery: fb.battery,
    ports: fb.ports,
    bestFor: (item.idealFor || []).slice(0, 3).join(", ") || item.category,
    notIdeal: fb.notIdeal
  };
}

// Human rank label with concrete reason
function getRankReason(item, rankNum, query) {
  const q = normalize(query);
  const meta = getHardwareMeta(item);
  const ramShort = String(item.ram || "").replace(/\(.*?\)/g, "").trim();
  const focus = q.includes("coding") ? "coding" : q.includes("gaming") ? "gaming" : q.includes("travel") ? "travel" : q.includes("battery") ? "battery" : "overall";
  const traits = [];
  if (ramShort && ramShort !== "None") traits.push(ramShort);
  if (/air|fanless/i.test(item.name || "")) traits.push("silent fanless");
  else if (/oled/i.test(item.screen || "")) traits.push("OLED screen");
  if (meta.weight && !meta.weight.includes("Wall")) traits.push(meta.weight);
  const prefix = rankNum === 1 ? `#1 for ${focus}` : `#${rankNum} match`;
  return traits.length ? `${prefix} — ${traits.slice(0, 3).join(", ")}` : prefix;
}

// Plain-English explanation connecting the user's own search words to real specs
function buildMatchExplanation(item, query) {
  const rawTerms = String(query || "")
    .split(/[,;/]+|\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !/^(and|the|for|with|best|good|want|need|under|my)$/i.test(t));

  const blob = normalize(textBlob(item));
  const matchedWords = [];
  rawTerms.forEach((t) => {
    const tl = t.toLowerCase();
    if (matchedWords.some((w) => w.toLowerCase() === tl)) return;
    if (
      blob.includes(tl) ||
      (tl === "coding" && (blob.includes("coding") || blob.includes("software") || blob.includes("16gb") || blob.includes("32gb"))) ||
      (tl === "lightweight" && (blob.includes("air") || blob.includes("slim") || blob.includes("thin") || blob.includes("light") || (item.scores && item.scores.mobility >= 80))) ||
      (tl === "battery" && (blob.includes("battery") || blob.includes("snapdragon") || blob.includes("apple m") || (item.scores && item.scores.efficiency >= 88))) ||
      (tl === "travel" && (blob.includes("travel") || blob.includes("air") || blob.includes("slim") || (item.scores && item.scores.mobility >= 82)))
    ) {
      matchedWords.push(t);
    }
  });

  const facts = [];
  if (item.ram) facts.push(String(item.ram).replace(/\(.*?\)/g, "").trim());
  if (item.storage) facts.push(String(item.storage).replace(/\(.*?\)/g, "").trim());
  if (item.cpu) facts.push(String(item.cpu).replace(/\(.*?\)/g, "").trim());

  const userPart = matchedWords.length
    ? `You said ${matchedWords.slice(0, 4).join(" + ")}`
    : rawTerms.length
      ? `Closest match in budget for "${rawTerms.slice(0, 3).join(" ")}"`
      : "Fits your budget ceiling";

  return `${userPart} → this has ${facts.slice(0, 3).join(", ")}.`;
}

// Custom TechSwipe SVG Logo
function renderBrandLogo(className = "brand-logo-svg") {
  return `
    <svg class="${className}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="TechSwipe logo">
      <rect width="64" height="64" rx="14" fill="#166534"/>
      <rect x="13" y="17" width="27" height="32" rx="5" transform="rotate(-11 26.5 33)" fill="#ffffff" fill-opacity="0.28" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5"/>
      <rect x="23" y="14" width="27" height="34" rx="5" transform="rotate(8 36.5 31)" fill="#ffffff"/>
      <g transform="rotate(8 36.5 31)">
        <rect x="28" y="20" width="17" height="12" rx="2.5" fill="#166534" fill-opacity="0.14"/>
        <path d="M32.5 26l2.5 2.5 5-5" fill="none" stroke="#166534" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="28" y="36" width="11" height="2.4" rx="1.2" fill="#111111" fill-opacity="0.72"/>
        <rect x="28" y="40.5" width="7" height="2.2" rx="1.1" fill="#111111" fill-opacity="0.32"/>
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
            <h2 id="theme-prompt-title">Choose your reading mode</h2>
            <p>You can change this anytime from the top bar.</p>
          </div>
        </div>
        <div class="theme-choice-grid" role="radiogroup" aria-label="Appearance options">
          <button type="button" class="theme-choice ${pending === "light" ? "selected" : ""}" data-theme-choice="light" role="radio" aria-checked="${pending === "light"}">
            <div class="theme-swatch light-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">Light mode</span>
            <span class="theme-choice-desc">Clean white background with dark text.</span>
          </button>
          <button type="button" class="theme-choice ${pending === "dark" ? "selected" : ""}" data-theme-choice="dark" role="radio" aria-checked="${pending === "dark"}">
            <div class="theme-swatch dark-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">Dark mode</span>
            <span class="theme-choice-desc">Low-glare charcoal for night reading.</span>
          </button>
          <button type="button" class="theme-choice ${pending === "system" ? "selected" : ""}" data-theme-choice="system" role="radio" aria-checked="${pending === "system"}">
            <div class="theme-swatch system-swatch"><i></i><b></b></div>
            <span class="theme-choice-title">System default</span>
            <span class="theme-choice-desc">Matches your device setting automatically.</span>
          </button>
        </div>
        <div class="theme-prompt-footer">
          <span>Saved only in this browser.</span>
          <button type="button" class="primary-btn" id="theme-confirm-btn">Continue</button>
        </div>
      </div>
    </div>
  `;
}

// Engineering Branch Profiles
const branchProfiles = {
  CSE: { software: ["VS Code", "Docker", "Git", "IntelliJ", "Kubernetes"], hardwareRequirements: ["16GB+ RAM Mandatory", "Multi-Threaded CPU Focus"], terms: ["Coding", "Data Science", "Software Engineering", "Linux", "16GB", "32GB"], biasType: "computational" },
  AI: { software: ["TensorFlow", "PyTorch", "Jupyter Labs", "CUDA Toolkit", "Python"], hardwareRequirements: ["Nvidia Tensor Cores Highly Recommended", "High VRAM Baseline"], terms: ["AI Workloads", "Machine Learning", "Data Science", "Nvidia", "RTX", "CUDA"], biasType: "cuda-heavy" },
  IT: { software: ["Wireshark", "VirtualBox", "AWS CLI", "MySQL", "Ubuntu Server"], hardwareRequirements: ["High SSD Speed & Core Density Priority"], terms: ["Coding", "Software Engineering", "Cybersecurity", "Data Analysis", "16GB"], biasType: "computational" },
  ECE: { software: ["MATLAB", "Xilinx Vivado", "Logisim", "LTSpice", "Keil uVision"], hardwareRequirements: ["High Single-Core Clock Speed Priority"], terms: ["Engineering", "Coding", "CAD", "Balanced Thermal limits", "MATLAB"], biasType: "math-heavy" },
  Electrical: { software: ["MATLAB", "Simulink", "LabVIEW", "ETAP", "AutoCAD Electrical"], hardwareRequirements: ["Sustained Processing Thermal Scaling Required"], terms: ["Engineering", "CAD", "Data Analysis", "Reliable Processing"], biasType: "math-heavy" },
  Mechanical: { software: ["SolidWorks", "ANSYS", "AutoCAD 3D", "Fusion 360", "CATIA"], hardwareRequirements: ["Dedicated GPU Mandatory", "Avoid Integrated Graphics"], terms: ["CAD", "Engineering", "3D Design", "Workstation", "RTX", "Discrete"], biasType: "gpu-mandatory" },
  Civil: { software: ["AutoCAD 2D/3D", "STAAD Pro", "Revit", "ETABS", "ArcGIS"], hardwareRequirements: ["High Resolution VRAM Framebuffer Priority"], terms: ["CAD", "Engineering", "3D Design", "Large-screen Rendering"], biasType: "gpu-mandatory" },
  Architecture: { software: ["Rhino 3D", "V-Ray", "Lumion", "SketchUp", "Adobe Creative Suite"], hardwareRequirements: ["Maximum VRAM Check & Color-Accurate Display Baseline"], terms: ["CAD", "3D Design", "Design", "Creator", "Color", "OLED", "Workstation"], biasType: "gpu-mandatory" },
  Design: { software: ["Figma", "Adobe Illustrator", "After Effects", "Blender", "Premiere Pro"], hardwareRequirements: ["Color Certified Panel (OLED/IPS P3) Baseline Required"], terms: ["Design", "Digital Art", "Creator", "Photo Editing", "Video Editing"], biasType: "creator-heavy" },
  Business: { software: ["Excel Macro Suite", "Tableau", "PowerBI", "SAP", "Slack"], hardwareRequirements: ["Extreme Battery Lifespan Focus Over Power"], terms: ["Business", "Travel", "Writing", "Battery", "Lightweight"], biasType: "efficiency-focused" },
  Cybersecurity: { software: ["Kali Linux", "Metasploit", "Burp Suite", "Gidhra", "Hashcat"], hardwareRequirements: ["Hardware Virtualization (VT-x/AMD-V) Baseline Mandatory"], terms: ["Cybersecurity", "Linux", "Secure Architecture", "Keyboard"], biasType: "computational" },
  DataScience: { software: ["RStudio", "Apache Spark", "Hadoop", "Tableau", "Python Suite"], hardwareRequirements: ["High Dual-Channel Bus Memory Throughput Mandatory"], terms: ["Data Science", "Machine Learning", "Coding", "Data Analysis"], biasType: "computational" },
  Chemical: { software: ["ASPEN Plus", "CHEMCAD", "MATLAB", "COMSOL Multiphysics"], hardwareRequirements: ["Vector Processing Throughput Focus"], terms: ["Engineering", "Data Analysis", "Coding", "Balanced System"], biasType: "math-heavy" },
  Biotechnology: { software: ["BLAST", "PyMOL", "SnapGene", "MATLAB", "BioPython Suite"], hardwareRequirements: ["Highly Efficient Battery and Silent Acoustics Baseline"], terms: ["Data Analysis", "Research", "Efficient Architecture", "Quiet"], biasType: "efficiency-focused" }
};

const purposeProfiles = {
  "Coding + College": ["Coding", "College", "School/Work", "keyboard", "battery"],
  "Gaming After Class": ["Gaming", "Streaming", "Esports", "high-refresh", "rgb"],
  "Creator Projects": ["Creator", "Video Editing", "Design", "oled", "color"],
  "Light Carry Daily": ["Travel", "Business", "Writing", "lightweight", "battery"],
  "Budget Survival": ["Budget", "School/Work", "Web Browsing", "cheap", "value"],
};

const branchLabels = {
  CSE: "CSE - Computer Science", ECE: "ECE - Electronics", Mechanical: "Mechanical Engineering",
  Design: "Design / UX / Creative Tech", Business: "Business / Management", IT: "IT - Information Technology",
  AI: "AI and Machine Learning", DataScience: "Data Science", Cybersecurity: "Cybersecurity",
  Electrical: "Electrical Engineering", Civil: "Civil Engineering", Chemical: "Chemical Engineering",
  Biotechnology: "Biotechnology", Architecture: "Architecture / Planning",
};

const ROAST_PRESETS = [
  { id: "college2016", label: "2016 College Laptop", specs: "8GB DDR3 RAM, Intel Core i3-6100U, 256GB HDD, cracked hinge, fan sounds like a jet engine, 2hr battery" },
  { id: "gtx1050", label: "Dusty GTX 1050 Rig", specs: "8GB RAM, Intel Core i5-7400, GTX 1050 2GB, 1TB HDD, runs hot and stutters in modern games" },
  { id: "intelAir", label: "2019 Intel MacBook Air", specs: "8GB RAM, Intel Core i5 dual-core, 128GB SSD, Intel UHD 617, throttles on video calls, loud fans" },
  { id: "chromebook", label: "Budget Office Tower", specs: "4GB RAM, Intel Celeron N4020, 128GB eMMC, integrated graphics, lags with 5 browser tabs" },
  { id: "midrange", label: "Solid Mid-Range PC", specs: "16GB DDR4 RAM, Ryzen 5 5600, RTX 3060, 1TB NVMe SSD, quiet dual fans" }
];

// GTA 6 Data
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
  { id: "ps5", label: "PS5 Console Spec", cpu: "high", gpu: "high", ram: "16", storageType: "nvme" },
  { id: "sweet", label: "RTX 4070 Sweet Spot", cpu: "high", gpu: "sweet", ram: "32", storageType: "nvme" },
  { id: "beast", label: "RTX 4080+ Flagship", cpu: "flagship", gpu: "flagship", ram: "64", storageType: "nvme" },
  { id: "budget", label: "Budget 1080p Rig", cpu: "mid", gpu: "mid", ram: "16", storageType: "sata_ssd" },
  { id: "entry", label: "Entry Student Rig", cpu: "entry", gpu: "none", ram: "8", storageType: "sata_ssd" },
];

function gta6Evaluate(specs) {
  const cpuTier = GTA6_CPU_TIERS.find((t) => t.value === specs.cpu) || GTA6_CPU_TIERS[0];
  const gpuTier = GTA6_GPU_TIERS.find((t) => t.value === specs.gpu) || GTA6_GPU_TIERS[0];
  const ram = Number(specs.ram) || 8;
  const storage = specs.storageType || "sata_ssd";
  const reasons = [];
  let pass = true;
  if (gpuTier.score < 2) { pass = false; reasons.push(`GPU (${gpuTier.label}) is below the predicted GTX 1660 / RX 6600-class minimum.`); }
  if (cpuTier.score < 2) { pass = false; reasons.push(`CPU (${cpuTier.label}) is below the predicted i5-6600K / Ryzen 5 3600-class minimum.`); }
  if (ram < 12) { pass = false; reasons.push(`${ram}GB RAM is below the predicted 12GB minimum (16GB recommended).`); }
  if (storage === "hdd") { pass = false; reasons.push("An HDD will bottleneck streaming a dense open world — an SSD is expected to be effectively mandatory."); }
  let readiness = Math.round((gpuTier.score / 5) * 45 + (cpuTier.score / 4) * 25 + (ram >= 32 ? 20 : ram >= 16 ? 16 : ram >= 12 ? 10 : 4) + (storage === "nvme" ? 10 : storage === "sata_ssd" ? 7 : 0));
  if (!pass && readiness > 55) readiness = 55;
  let tier = "Below predicted minimum", targetRes = "720p / Sub-1080p", fpsTarget = "< 25 FPS", fidelity = "Insufficient Hardware", rayTracing = "Unsupported";
  if (pass) {
    if (gpuTier.score >= 5 && cpuTier.score >= 4) { tier = "Predicted Ultra / 4K Flagship"; targetRes = "4K UHD (3840 × 2160)"; fpsTarget = "60 – 90+ FPS"; fidelity = "Cinematic (Max RT)"; rayTracing = "Full Path Tracing"; }
    else if (gpuTier.score >= 4) { tier = "Predicted Recommended / 1440p"; targetRes = "1440p QHD (2560 × 1440)"; fpsTarget = "60 – 80 FPS"; fidelity = "High Settings"; rayTracing = "Hardware RT"; }
    else if (gpuTier.score >= 3) { tier = "Predicted Solid 1080p"; targetRes = "1080p FHD"; fpsTarget = "50 – 60 FPS"; fidelity = "Medium-High"; rayTracing = "Selective RT"; }
    else { tier = "Predicted Minimum Settings"; targetRes = "1080p Dynamic"; fpsTarget = "30 – 45 FPS"; fidelity = "Low-Medium"; rayTracing = "Raster Only"; }
  }
  const positives = [];
  if (gpuTier.score >= 2) positives.push(`GPU tier (${gpuTier.label}) clears the predicted baseline.`);
  if (cpuTier.score >= 2) positives.push(`CPU tier (${cpuTier.label}) clears the predicted baseline.`);
  if (ram >= 12) positives.push(`${ram}GB RAM meets the predicted requirement.`);
  if (storage !== "hdd") positives.push(`${storage === "nvme" ? "NVMe" : "SATA"} SSD meets the expected baseline.`);
  const franchiseLadder = [
    { id: "gtavc", title: "GTA: Vice City (Classic)", year: "2002", icon: "🌴", canRun: true, performance: "200+ FPS", badge: "Flawless", badgeType: "flawless", details: "Runs effortlessly at max settings." },
    { id: "gtasa", title: "GTA: San Andreas", year: "2004", icon: "🏙️", canRun: true, performance: "144+ FPS", badge: "Flawless", badgeType: "flawless", details: "Runs at max refresh rate." },
    { id: "gta4", title: "GTA IV: Complete Edition", year: "2008", icon: "🗽", canRun: true, performance: gpuTier.score >= 1 ? "80–120+ FPS" : "45–60 FPS", badge: gpuTier.score >= 1 ? "Smooth" : "Playable", badgeType: gpuTier.score >= 1 ? "smooth" : "playable", details: "Handles Liberty City smoothly." },
    { id: "gtav", title: "GTA V & Online", year: "2015", icon: "🚗", canRun: true, performance: gpuTier.score >= 4 ? "120+ FPS (1440p/4K)" : gpuTier.score >= 2 ? "75–100 FPS (1080p)" : "40–60 FPS", badge: gpuTier.score >= 2 ? "High FPS" : "Playable", badgeType: gpuTier.score >= 2 ? "flawless" : "playable", details: "Handles Los Santos and Online." },
    { id: "gta6", title: "GTA VI (Predicted)", year: "Next-Gen", icon: "🌆", canRun: pass, performance: pass ? fpsTarget : "< 25 FPS", badge: pass ? "Cleared" : "Upgrade Needed", badgeType: pass ? "flawless" : "fail", details: pass ? `${tier} (${targetRes})` : (reasons[0] || "Below predicted minimum.") }
  ];
  const highestCleared = pass ? "GTA VI (Next-Gen)" : (ram >= 8 ? "GTA V & Online" : "GTA IV");
  return { pass, tier, readiness, targetRes, fpsTarget, fidelity, rayTracing, reasons, positives, franchiseLadder, highestCleared, modalData: { badge: pass ? "GTA 6 Cleared" : "Upgrade Needed", badgeClass: pass ? "pass" : "gtav-tier", emoji: pass ? "✓" : "!", title: `Highest Cleared: ${highestCleared}`, desc: pass ? `Forecast: <strong>${targetRes}</strong> at <strong>${fpsTarget}</strong>.` : `Bottleneck: <em>${reasons[0] || "Below minimum"}</em>.`, stat1: `${readiness}% Readiness`, stat2: highestCleared, stat3: fidelity, btnText: "Continue", isPass: pass } };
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
  showSplash: false, // Instant editorial homepage load
  visibleLimit: 6,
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
try { const saved = localStorage.getItem("techswipe_shortlist"); if (saved) state.savedMatches = JSON.parse(saved); } catch (e) {}
function persistShortlist() { try { localStorage.setItem("techswipe_shortlist", JSON.stringify(state.savedMatches)); } catch (e) {} }

function formatPrice(value) {
  const rounded = Math.round((value * USD_TO_INR) / 500) * 500;
  return `~${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(rounded)}`;
}
function formatBudget(value) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value); }
function budgetInUsd() { return state.budget / USD_TO_INR; }
function normalize(text) { return String(text || "").toLowerCase(); }
function normalizeModelKey(text) { return String(text || "").toLowerCase().replace(/\+/g, "plus").replace(/[^a-z0-9]/g, ""); }
function escapeHtml(value) { return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;"); }
function textBlob(laptop) { return [laptop.name, laptop.brand, laptop.cpu, laptop.ram, laptop.storage, laptop.graphics, laptop.screen, laptop.category || "Laptops", ...(laptop.idealFor || []), ...(laptop.vibeKeywords || [])].join(" "); }

// STRICT category intent inference so coding/laptop searches NEVER return phones/foldables
function inferCategoryFromQuery(query) {
  const q = normalize(query);
  if (state.activeCategory !== "All") return { category: state.activeCategory, inferred: false, reason: "" };

  const mentionsPhone = /\b(phone|smartphone|iphone|galaxy s|galaxy z|pixel|oneplus|foldable|fold|5g)\b/.test(q);
  const mentionsTablet = /\b(tablet|ipad|stylus|kindle)\b/.test(q);
  const mentionsAudio = /\b(headphone|headphones|earbud|earbuds|airpods|anc|audio|music|speaker)\b/.test(q);
  const mentionsWatch = /\b(watch|smartwatch|wearable|fitness band|garmin)\b/.test(q);
  const mentionsMonitor = /\b(monitor|ultrawide|4k 240hz|display panel)\b/.test(q);
  const mentionsConsole = /\b(console|ps5|playstation|xbox|switch|handheld|steam deck)\b/.test(q);
  const mentionsGpu = /\b(gpu|graphics card|rtx 5090|rtx 4090|rtx 4070 ti|desktop tower|pc build)\b/.test(q);
  const mentionsLaptop = /\b(laptop|macbook|ultrabook|thinkpad|notebook|coding|programming|developer|vscode|vs code|docker|compile|college|student|cad|blender|clamshell)\b/.test(q);

  if (mentionsLaptop && !mentionsPhone && !mentionsTablet && !mentionsAudio && !mentionsWatch && !mentionsMonitor && !mentionsConsole && !mentionsGpu) {
    return { category: "Laptops", inferred: true, reason: "Showing laptops because your search mentions laptop/coding use." };
  }
  if (mentionsPhone && !mentionsLaptop) return { category: "Smartphones", inferred: true, reason: "Showing smartphones based on your search." };
  if (mentionsTablet && !mentionsLaptop) return { category: "Tablets", inferred: true, reason: "Showing tablets based on your search." };
  if (mentionsAudio && !mentionsLaptop) return { category: "Audio", inferred: true, reason: "Showing headphones and audio gear based on your search." };
  if (mentionsWatch && !mentionsLaptop) return { category: "Wearables", inferred: true, reason: "Showing wearables based on your search." };
  if (mentionsMonitor && !mentionsLaptop) return { category: "Monitors", inferred: true, reason: "Showing monitors based on your search." };
  if (mentionsConsole && !mentionsLaptop) return { category: "Consoles & Handhelds", inferred: true, reason: "Showing consoles and handhelds based on your search." };
  if (mentionsGpu && !mentionsLaptop) return { category: "PC & GPUs", inferred: true, reason: "Showing desktops and GPUs based on your search." };
  return { category: "All", inferred: false, reason: "" };
}

function matchesOperatingSystem(item, targetOs) {
  if (!targetOs || targetOs === "All" || targetOs === "All OS") return true;
  const brand = (item.brand || "").toLowerCase();
  const name = (item.name || "").toLowerCase();
  const eco = (item.ecosystem || "").toLowerCase();
  const cat = (item.category || "").toLowerCase();
  const isApple = brand === "apple" || name.includes("macbook") || name.includes("imac") || name.includes("ipad") || name.includes("iphone") || name.includes("apple watch") || eco === "apple";
  if (targetOs === "Mac OS") {
    if (isApple) return true;
    if (cat.includes("laptop") || cat.includes("pc") || cat.includes("smartphone") || cat.includes("tablet")) return false;
    return eco === "universal";
  }
  if (targetOs === "Windows") {
    if (isApple) return false;
    if ((cat.includes("smartphone") || cat.includes("tablet") || cat.includes("wearable")) && !eco.includes("windows")) return false;
    return true;
  }
  if (targetOs === "Android") {
    if (isApple) return false;
    if (cat.includes("monitor") || cat.includes("console") || cat.includes("pc & gpus") || cat.includes("laptop")) return false;
    return eco.includes("android") || name.includes("galaxy") || name.includes("pixel") || name.includes("oneplus") || name.includes("xiaomi");
  }
  return true;
}

function scoreLaptop(laptop, query, priceLimit, weightedTerms = [], effectiveCategory = state.activeCategory) {
  const priceInr = getPriceInrValue(laptop);
  if (priceInr > state.budget) return -Infinity;
  if (effectiveCategory !== "All" && laptop.category !== effectiveCategory) return -Infinity;
  if (state.activeTab === "Matchmaker" && state.phoneSync && state.phoneSync !== "All") {
    if (!matchesOperatingSystem(laptop, state.phoneSync)) return -Infinity;
  }

  const blob = normalize(textBlob(laptop));
  const rawQuery = normalize(query);
  let score = 0;
  const expansionMatrix = [
    { keys: ["ml", "ai", "learning", "data", "compile"], targets: ["nvidia", "rtx", "cuda", "16gb", "32gb", "ryzen 9", "core i9", "m4"] },
    { keys: ["edit", "design", "render", "creator", "blend"], targets: ["oled", "creators", "rtx", "discrete", "p3", "ips", "pro"] },
    { keys: ["game", "fps", "play", "steam", "refresh"], targets: ["rtx", "144hz", "165hz", "240hz", "graphics", "radeon rx", "switch", "adreno"] },
    { keys: ["travel", "battery", "carry", "lightweight", "slim"], targets: ["thin", "fanless", "efficient", "air", "evo", "snapdragon"] }
  ];
  expansionMatrix.forEach((node) => {
    if (node.keys.some((k) => rawQuery.includes(k))) {
      node.targets.forEach((t) => { if (blob.includes(t)) score += 20; });
    }
  });
  rawQuery.split(/[^a-z0-9+]+/).filter(Boolean).forEach((term) => { if (blob.includes(term)) score += 12; });
  weightedTerms.forEach((term) => { if (blob.includes(normalize(term))) score += 18; });

  let powerWeight = 0.14, mobilityWeight = 0.11, efficiencyWeight = 0.12;
  if (["game", "fps", "render", "cad", "heavy", "compile"].some((k) => rawQuery.includes(k))) {
    powerWeight = 0.45; mobilityWeight = 0.05; efficiencyWeight = 0.05;
  } else if (["travel", "battery", "carry", "light", "college", "cafe"].some((k) => rawQuery.includes(k))) {
    powerWeight = 0.05; mobilityWeight = 0.40; efficiencyWeight = 0.35;
  }

  if (state.activeTab === "Engineering") {
    const profile = branchProfiles[state.branch];
    if (profile) {
      if (profile.biasType === "gpu-mandatory") {
        const gpuBlob = normalize(`${laptop.graphics || ""} ${laptop.cpu || ""} ${laptop.name || ""}`);
        if (!/\brtx\b|\bradeon rx\b|\bgeforce\b|\bapple m\d+ (pro|max)\b|\bdiscrete\b/.test(gpuBlob)) return -Infinity;
        powerWeight = 0.50; mobilityWeight = 0.05; efficiencyWeight = 0.05;
      } else if (profile.biasType === "cuda-heavy") {
        if (!blob.includes("nvidia") && !blob.includes("rtx")) score -= 60;
        powerWeight = 0.40; efficiencyWeight = 0.20;
      } else if (profile.biasType === "computational") {
        if (blob.includes("16gb") || blob.includes("32gb")) score += 35;
        powerWeight = 0.30; efficiencyWeight = 0.20;
      } else if (profile.biasType === "math-heavy") {
        powerWeight = 0.35; efficiencyWeight = 0.25;
      } else if (profile.biasType === "efficiency-focused") {
        powerWeight = 0.05; mobilityWeight = 0.45; efficiencyWeight = 0.40;
      }
    }
  }

  const scores = laptop.scores || { power: 50, mobility: 50, efficiency: 50 };
  score += scores.power * powerWeight + scores.mobility * mobilityWeight + scores.efficiency * efficiencyWeight;
  const allocationRatio = laptop.price / priceLimit;
  if (allocationRatio >= 0.85 && allocationRatio <= 1.0) score += 40;
  else if (allocationRatio < 0.50) score -= 30;
  return score;
}

function getMatches() {
  const currentBudgetUsd = budgetInUsd();
  if (state.activeTab === "Engineering") {
    const profile = branchProfiles[state.branch] || branchProfiles.CSE;
    const terms = [...profile.terms, ...(purposeProfiles[state.purpose] || [])];
    return state.laptops
      .map((laptop) => ({ laptop, rank: scoreLaptop(laptop, `${state.branch} ${state.purpose}`, currentBudgetUsd, terms, state.activeCategory) }))
      .filter(({ rank }) => rank !== -Infinity)
      .sort((a, b) => b.rank - a.rank)
      .map(({ laptop }) => laptop);
  }
  const intent = state.activeTab === "Matchmaker" ? inferCategoryFromQuery(state.query) : { category: state.activeCategory };
  return state.laptops
    .map((laptop) => ({ laptop, rank: scoreLaptop(laptop, state.query, currentBudgetUsd, [], intent.category) }))
    .filter(({ rank }) => rank !== -Infinity)
    .sort((a, b) => b.rank - a.rank)
    .map(({ laptop }) => laptop);
}

function gta6CapableLaptops() {
  return state.laptops
    .filter((laptop) => {
      const cat = laptop.category || "";
      const isBareGpu = cat === "PC & GPUs" && !/pc|build|desktop|tower|player|workstation|rig/i.test(laptop.name || "");
      if (isBareGpu || ["Audio", "Wearables", "Monitors", "Smartphones", "Tablets"].includes(cat)) return false;
      const blob = normalize(textBlob(laptop));
      return /\brtx\b|\bradeon rx\b|\bapple m\d+ (pro|max)\b|\b5090\b|\bpssr\b/.test(blob) && (parseInt(normalize(laptop.ram), 10) || 0) >= 16;
    })
    .sort((a, b) => a.price - b.price)
    .slice(0, 6);
}

// ================= HEADER & FOOTER =================
function renderHeader() {
  return `
    <header class="site-header">
      <nav class="nav">
        <div class="brand" data-action="home" role="button" tabindex="0" aria-label="TechSwipe home">
          ${renderBrandLogo("brand-logo-svg")}
          <div class="brand-wordmark">
            <h1>TechSwipe</h1>
            <span class="brand-tagline">Buying guide for India</span>
          </div>
        </div>
        <div class="tabs" role="tablist" aria-label="Sections">
          ${TABS.map((tab) => `<button class="tab ${state.activeTab === tab ? "active" : ""}" data-tab="${escapeHtml(tab)}" role="tab" aria-selected="${state.activeTab === tab}">${escapeHtml(tab)}</button>`).join("")}
        </div>
        <div class="nav-right">
          <span class="data-status-text">Specs checked ${PRICE_CHECKED_DATE} · Prices may vary by retailer</span>
          <button type="button" class="header-shortlist-btn" data-action="scroll-shortlist" title="Jump to compare shortlisted products">
            Shortlist <span class="shortlist-count-num" id="header-shortlist-count">${state.savedMatches.length}</span>
          </button>
          ${renderThemeSwitcher()}
        </div>
      </nav>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer" id="about">
      <div class="footer-grid">
        <div class="footer-col">
          <h4>About TechSwipe</h4>
          <p>Built by Sumit Jani (SUMITJANI838) as an independent, open-source buying guide to help students and developers pick reliable hardware without hype or sponsored placements.</p>
        </div>
        <div class="footer-col">
          <h4>Methodology</h4>
          <p><a href="#how-matching">How matching works</a> — strictly filtered by budget and category intent, explaining each match from your own words with honest trade-offs.</p>
        </div>
        <div class="footer-col">
          <h4>Contact &amp; Code</h4>
          <ul>
            <li><a href="${REPO_URL}" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a></li>
            <li><a href="${REPO_URL}/issues" target="_blank" rel="noopener noreferrer">Contact / Report outdated spec ↗</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Price disclaimer</h4>
          <p>Prices change in India, check retailer before buying. Estimated prices are rounded from MSRP and marked with ~. Specs checked ${PRICE_CHECKED_DATE}.</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Built by Sumit Jani · Open source on GitHub</span>
        <span>No sponsored rankings, fake reviews, or affiliate pressure.</span>
      </div>
    </footer>
  `;
}

// ================= HOMEPAGE: MATCHMAKER (EDITORIAL LAYOUT) =================
function getHeroHeadingForCategory(cat) {
  const map = {
    All: "Find the right laptop for your budget and work",
    Laptops: "Find the right laptop for your budget and work",
    Smartphones: "Find the right phone without guessing on specs",
    Tablets: "Find the right tablet for study, drawing, or reading",
    Audio: "Find headphones and earbuds worth buying",
    "PC & GPUs": "Compare desktop PCs and graphics cards clearly",
    "Consoles & Handhelds": "Find the right console or handheld for your games",
    Wearables: "Find a smartwatch that actually fits your routine",
    Monitors: "Compare displays by resolution, panel, and trade-offs"
  };
  return map[cat] || map.All;
}

function renderPriceBlock(item, compact = false) {
  const retailer = getRetailerInfo(item);
  const price = getPriceDisplay(item);
  const isSaved = state.savedMatches.some((s) => s.id === item.id);
  return `
    <div class="${compact ? "match-row-price" : "price-block"}">
      <div class="price-line">
        <span class="price-amount">${escapeHtml(price.text)}</span>
        <span class="price-retailer">at ${escapeHtml(retailer.name)}</span>
      </div>
      <div class="price-meta">
        <span>Checked ${escapeHtml(price.checked)}</span>
        <a href="${retailer.url}" target="_blank" rel="noopener noreferrer">Check on ${escapeHtml(retailer.name)} ↗</a>
        ${!compact ? `<a href="${retailer.altUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(retailer.altName)} ↗</a>` : ""}
      </div>
      <p class="price-disclaimer">${price.verified ? escapeHtml(price.note) : "Estimated INR · Prices change in India, check retailer."}</p>
      ${compact ? `
        <div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;">
          <button type="button" class="secondary-btn" data-detail-id="${item.id}" style="flex:1; padding:7px 10px;">Details</button>
          <button type="button" class="secondary-btn ${isSaved ? "btn-shortlisted" : ""}" data-shortlist-toggle="${item.id}" style="padding:7px 10px;">${isSaved ? "Shortlisted" : "Shortlist"}</button>
        </div>
      ` : ""}
    </div>
  `;
}

function renderFeaturedPick(item) {
  const img = getProductImage(item);
  const meta = getHardwareMeta(item);
  const why = buildMatchExplanation(item, state.query);
  const cons = (item.cons || []).slice(0, 2);
  const isSaved = state.savedMatches.some((s) => s.id === item.id);
  const rankLabel = getRankReason(item, 1, state.query);

  return `
    <article class="featured-pick">
      <div class="featured-media">
        <img src="${img.src}" alt="${escapeHtml(item.name)}" />
        <span class="media-credit">${escapeHtml(img.credit)}</span>
      </div>
      <div class="featured-body">
        <div>
          <p class="rank-reason-label">${escapeHtml(rankLabel)}</p>
          <h3>${escapeHtml(item.name)}</h3>
        </div>

        <div class="why-match-box">
          <strong>Why this matches you</strong>
          ${escapeHtml(why)}
        </div>

        <p class="hw-facts-row">
          <span><b>Weight:</b> ${escapeHtml(meta.weight)}</span>
          <span><b>Battery:</b> ${escapeHtml(meta.battery)}</span>
          <span><b>RAM:</b> ${escapeHtml(item.ram)}</span>
          <span><b>Storage:</b> ${escapeHtml(item.storage)}</span>
        </p>

        ${cons.length ? `
          <div class="cons-box">
            <strong>Trade-off:</strong> ${escapeHtml(cons.join(" · "))}
          </div>
        ` : ""}

        ${renderPriceBlock(item, false)}

        <div class="card-actions-row">
          <button type="button" class="primary-btn" data-detail-id="${item.id}">Details</button>
          <button type="button" class="secondary-btn ${isSaved ? "btn-shortlisted" : ""}" data-shortlist-toggle="${item.id}">${isSaved ? "Shortlisted" : "Add to Shortlist"}</button>
        </div>
      </div>
    </article>
  `;
}

function renderMatchRow(item, rankNum) {
  const img = getProductImage(item);
  const meta = getHardwareMeta(item);
  const why = buildMatchExplanation(item, state.query);
  const conText = (item.cons && item.cons[0]) ? item.cons[0] : "Check ports and upgrade options before buying.";
  const rankLabel = getRankReason(item, rankNum, state.query);

  return `
    <article class="match-row">
      <div class="match-row-thumb">
        <img src="${img.src}" alt="${escapeHtml(item.name)}" loading="lazy" />
      </div>
      <div class="match-row-body">
        <p class="rank-reason-label">${escapeHtml(rankLabel)}</p>
        <h4>${escapeHtml(item.name)}</h4>
        <p class="row-why">${escapeHtml(why)}</p>
        <p class="hw-facts-row">
          <span><b>Weight:</b> ${escapeHtml(meta.weight)}</span>
          <span><b>Battery:</b> ${escapeHtml(meta.battery)}</span>
          <span><b>Storage:</b> ${escapeHtml(item.storage)}</span>
        </p>
        <p class="row-con"><strong>Trade-off:</strong> ${escapeHtml(conText)}</p>
      </div>
      ${renderPriceBlock(item, true)}
    </article>
  `;
}

function renderComparisonTable(items) {
  const hasSaved = state.savedMatches.length > 0;
  const rows = hasSaved ? state.savedMatches : items.slice(0, 5);
  if (!rows.length) return "";
  return `
    <section class="compare-section" id="compare-section" aria-labelledby="compare-heading">
      <h3 id="compare-heading">${hasSaved ? `Compare shortlisted products (${rows.length})` : "Compare top matches side by side"}</h3>
      <p class="section-sub">${hasSaved ? "Your saved picks compared side by side." : "Showing top matches — click Add to Shortlist on any product to build your own comparison."}</p>
      <div class="table-scroll">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>RAM</th>
              <th>Storage</th>
              <th>Weight</th>
              <th>Battery</th>
              <th>Trade-off</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((item) => {
              const retailer = getRetailerInfo(item);
              const price = getPriceDisplay(item);
              const meta = getHardwareMeta(item);
              const ramShort = String(item.ram || "").replace(/\(.*?\)/g, "").trim();
              const storageShort = String(item.storage || "").replace(/\(.*?\)/g, "").trim();
              const tradeoff = (item.cons && item.cons[0]) ? item.cons[0] : "—";
              return `
                <tr>
                  <td class="product-col">
                    ${escapeHtml(item.name)}
                    <div><button type="button" class="compare-link" data-detail-id="${item.id}" style="padding:0;">Details</button></div>
                  </td>
                  <td class="price-col">
                    ${escapeHtml(price.text)}
                    <div><a class="compare-link" href="${retailer.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(retailer.name)} ↗</a> · ${escapeHtml(price.checked)}</div>
                  </td>
                  <td>${escapeHtml(ramShort)}</td>
                  <td>${escapeHtml(storageShort)}</td>
                  <td>${escapeHtml(meta.weight)}</td>
                  <td>${escapeHtml(meta.battery)}</td>
                  <td class="tradeoff-col">${escapeHtml(tradeoff)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderInfoSections() {
  return `
    <section class="editorial-section" id="how-matching">
      <h3>How matching works</h3>
      <p class="lead">TechSwipe filters every product strictly by your INR budget ceiling and the category you select or describe in plain English. Picks are ranked purely on spec relevance to your stated needs (memory, storage, weight, battery, and platform), and every card spells out its honest trade-offs. No brand pays for placement, boosted scores, or featured slots.</p>
    </section>

    <section class="editorial-section" id="sources">
      <h3>Sources &amp; price freshness</h3>
      <ul class="sources-list">
        <li><strong>Verified India prices:</strong> Select listings (such as OnePlus Open and Microsoft Surface Pro 11) are checked directly against Amazon India, Flipkart, or Croma (checked ${PRICE_CHECKED_DATE}).</li>
        <li><strong>Estimated prices:</strong> Entries marked with <code>~</code> are rounded INR conversions from USD launch MSRPs — prices change in India, always click the retailer link before buying.</li>
        <li><strong>Hardware specs:</strong> Compiled from manufacturer spec sheets, Open Icecat blueprints, Best Buy, and GSMArena catalog references (checked ${PRICE_CHECKED_DATE}).</li>
        <li><strong>Product photography:</strong> Real hardware photos via Wikimedia Commons (CC BY-SA).</li>
      </ul>
    </section>

    <section class="editorial-section" id="faq">
      <h3>Frequently asked questions</h3>
      <div class="faq-list">
        <details class="faq-item">
          <summary>Are any recommendations sponsored or paid?</summary>
          <p>No. TechSwipe is an independent, open-source project with no brand sponsorships, paid rankings, or affiliate pressure. Trade-offs are shown alongside every product.</p>
        </details>
        <details class="faq-item">
          <summary>Why might phones or tablets show up in results?</summary>
          <p>When category is set to "All" and your search is generic (like "battery, lightweight"), multiple device categories can fit. Coding or laptop searches automatically narrow to Laptops — or click any category pill above to lock a single section.</p>
        </details>
        <details class="faq-item">
          <summary>How often are prices and specs updated?</summary>
          <p>Catalog specs are checked on a rolling schedule (most recently ${PRICE_CHECKED_DATE}). Because Indian sale prices and bank discounts move daily on Amazon India, Flipkart, and Croma, every card links directly to the live retailer search.</p>
        </details>
      </div>
    </section>
  `;
}

function renderHomepageResults() {
  const intent = inferCategoryFromQuery(state.query);
  const matches = getMatches();
  const visible = matches.slice(0, state.visibleLimit);
  const remaining = Math.max(0, matches.length - visible.length);
  const searchSummary = String(state.query || "").trim() || "all specs";

  if (!visible.length) {
    return `
      <div class="empty-state">
        <h3>No matching products in this budget</h3>
        <p>Try raising your budget slider, switching to "All", or using fewer search terms.</p>
      </div>
      ${renderComparisonTable([])}
      ${renderInfoSections()}
    `;
  }

  // Group visible results by category
  const groups = new Map();
  visible.forEach((item, idx) => {
    const label = item.category === "Tablets" ? "Tablets / 2-in-1s" : (item.category === "Smartphones" ? "Phones" : item.category);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push({ item, rankNum: idx + 1 });
  });

  const firstEntry = visible[0];
  let shownFirstFeatured = false;

  const groupedHtml = [...groups.entries()].map(([groupName, entries]) => `
    <div class="category-group">
      <div class="category-group-head">
        <h4>${escapeHtml(groupName)}</h4>
        <span class="category-group-count">${entries.length} shown</span>
      </div>
      ${entries.map(({ item, rankNum }) => {
        if (!shownFirstFeatured && item.id === firstEntry.id) {
          shownFirstFeatured = true;
          return renderFeaturedPick(item);
        }
        return renderMatchRow(item, rankNum);
      }).join("")}
    </div>
  `).join("");

  return `
    ${intent.inferred ? `<p class="auto-filter-note">${escapeHtml(intent.reason)} Pick a category above to browse other gear.</p>` : ""}
    <div class="results-header-bar">
      <h3>Recommended picks</h3>
      <p class="result-meta">${matches.length} products under ${formatBudget(state.budget)} ranked by: ${escapeHtml(searchSummary)}.</p>
    </div>
    ${groupedHtml}
    <div class="show-more-wrap">
      ${remaining > 0 ? `<button type="button" class="show-more-btn" data-action="show-more">Show more matches (${remaining} left)</button>` : ""}
      <p class="show-more-meta">Showing ${visible.length} of ${matches.length} matches under ${formatBudget(state.budget)}</p>
    </div>
    ${renderComparisonTable(matches)}
    ${renderInfoSections()}
  `;
}

function renderHomepage() {
  const intent = inferCategoryFromQuery(state.query);
  const heading = getHeroHeadingForCategory(state.activeCategory !== "All" ? state.activeCategory : intent.category);

  root.innerHTML = `
    ${renderHeader()}
    <main class="app">
      <section class="editorial-hero">
        <p class="hero-meta">Independent hardware guide · Specs checked ${PRICE_CHECKED_DATE}</p>
        <h2>${escapeHtml(heading)}</h2>
        <p class="hero-sub">Tell us what you'll use it for and your budget in India. We filter strictly by category, explain why every pick fits your words, and list honest trade-offs.</p>
      </section>

      <section class="controls-section">
        <div class="category-bar" role="tablist" aria-label="Product categories">
          ${CATEGORIES.map((cat) => `
            <button type="button" class="cat-pill ${state.activeCategory === cat ? "active" : ""}" data-category="${escapeHtml(cat)}" role="tab" aria-selected="${state.activeCategory === cat}">${escapeHtml(cat)}</button>
          `).join("")}
        </div>

        <form class="search-toolbar" id="matcher-form">
          <div class="field">
            <label for="query">What will you use it for? e.g. coding, college, travel</label>
            <input id="query" type="text" value="${escapeHtml(state.query)}" placeholder="e.g. coding, lightweight, battery, 16GB" />
          </div>
          <div class="field">
            <label for="os-select">Operating system</label>
            <select id="os-select">
              ${["All", "Windows", "Mac OS", "Android"].map((os) => `<option value="${os}" ${state.phoneSync === os ? "selected" : ""}>${os === "All" ? "All OS" : os}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="budget">
              <span class="budget-row">
                <span>Max budget</span>
                <span class="budget-value" id="budget-val-label">${formatBudget(state.budget)}</span>
              </span>
            </label>
            <input id="budget" type="range" min="25000" max="375000" step="5000" value="${state.budget}" />
          </div>
          <button type="submit" class="primary-btn">Update picks</button>
        </form>
      </section>

      <section id="homepage-results">${renderHomepageResults()}</section>
      ${renderFooter()}
    </main>
    ${renderThemePromptModal()}
  `;
}

// ================= SECONDARY PAGES (unchanged functionality until approved) =================
function renderSecondaryCard(item) {
  return `
    <article class="card">
      <div class="card-top">
        <div>
          <p class="eyebrow">${escapeHtml(item.brand)} · ${escapeHtml(item.category)}</p>
          <h3>${escapeHtml(item.name)}</h3>
        </div>
        <div class="price">${formatPrice(item.price)}</div>
      </div>
      <div class="specs">
        <div class="spec"><b>CPU:</b> ${escapeHtml(item.cpu)}</div>
        <div class="spec"><b>Memory:</b> ${escapeHtml(item.ram)} · ${escapeHtml(item.storage)}</div>
        <div class="spec"><b>Display:</b> ${escapeHtml(item.screen)}</div>
      </div>
      <p class="row-con"><strong>Trade-off:</strong> ${escapeHtml((item.cons && item.cons[0]) || "Check specs before buying.")}</p>
      <button class="mini-detail" data-detail-id="${item.id}">View full specs</button>
    </article>
  `;
}

function renderBranchPanel() {
  const profile = branchProfiles[state.branch] || branchProfiles.CSE;
  return `
    <div class="form">
      <div class="panel-title"><h2>Engineering</h2><p>Match hardware to your college branch requirements.</p></div>
      <label>Branch<select id="branch">${Object.keys(branchProfiles).map((item) => `<option value="${item}" ${item === state.branch ? "selected" : ""}>${branchLabels[item]}</option>`).join("")}</select></label>
      <label>Purpose<select id="purpose">${Object.keys(purposeProfiles).map((item) => `<option ${item === state.purpose ? "selected" : ""}>${item}</option>`).join("")}</select></label>
      <label><span class="budget-row"><span>Max budget</span><span class="budget-value">${formatBudget(state.budget)}</span></span><input id="budget" type="range" min="25000" max="375000" step="5000" value="${state.budget}" /></label>
      <div class="note"><b>Core tools:</b> ${profile.software.join(", ")}<br><b>Baseline specs:</b> ${profile.hardwareRequirements.join(" · ")}</div>
    </div>
  `;
}

function analyzeRig(input, tone = "brutal") {
  const raw = String(input || "").trim();
  const text = normalize(raw);
  const ramMatches = [...raw.matchAll(/\b(\d{1,3})\s*gb\s*(ddr[345]|lpddr\d\w*)?\s*(ram|memory)?\b/gi)];
  let ramGb = null, ramType = "";
  for (const m of ramMatches) {
    const val = parseInt(m[1], 10);
    if (val <= 128 && (m[2] || m[3] || [2, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128].includes(val))) {
      const after = raw.slice(m.index, m.index + 24).toLowerCase();
      if (/ssd|hdd|emmc|nvme|storage/.test(after) && !m[3]) continue;
      if (ramGb === null || val > ramGb) { ramGb = val; if (m[2]) ramType = m[2].toUpperCase(); }
    }
  }
  const hasHdd = /\bhdd\b|hard\s*drive|spinning/.test(text);
  const hasNvme = /\bnvme\b|pcie\s*[345]/.test(text);
  const hasSsd = /\bssd\b|sata/.test(text);
  const ramScore = ramGb === null ? 14 : ramGb <= 4 ? 3 : ramGb <= 8 ? 10 : ramGb >= 16 ? 22 : 15;
  const storageScore = hasHdd ? 3 : hasNvme ? 22 : hasSsd ? 16 : 12;
  const cpuScore = /\b(celeron|pentium|core\s*2)\b/.test(text) ? 4 : /\b(i3|ryzen\s*3)\b/.test(text) ? 8 : /\b(m[234]|i9|ryzen\s*9)\b/.test(text) ? 24 : 16;
  const gpuScore = /\brtx\s*[45]0\d{2}\b/.test(text) ? 22 : /\brtx\s*[23]0\d{2}\b/.test(text) ? 18 : /\bgtx\s*1050\b/.test(text) ? 5 : 10;
  const wear = [/\b(jet|loud|fan|fans)\b/.test(text), /\b(hot|throttl)\b/.test(text), /\b(crack|hinge|broken)\b/.test(text)].filter(Boolean).length;
  const score = Math.max(8, Math.min(98, Math.round(((ramScore + storageScore + cpuScore + gpuScore + Math.max(0, 12 - wear * 4)) / 100) * 100)));
  const tierClass = score <= 39 ? "critical" : score <= 70 ? "aging" : "solid";
  const tierLabel = score <= 39 ? "Overdue for replacement" : score <= 70 ? "Aging daily driver" : "Healthy hardware";
  const monologue = tone === "gentle"
    ? `Your setup scores ${score}/100. Upgrading storage or memory first will give you the biggest comfort boost.`
    : tone === "engineer"
      ? `Composite score ${score}/100. Primary bottleneck: ${hasHdd ? "HDD random I/O" : ramGb && ramGb <= 8 ? "memory paging ceiling" : "platform generation"}.`
      : `Score ${score}/100. ${hasHdd ? "A spinning hard drive is holding everything back." : ""} ${ramGb && ramGb <= 8 ? `${ramGb}GB RAM fills up fast with modern browsers.` : ""}`.trim();
  return {
    score, tone, tierClass, tierLabel, verdictTitle: score <= 39 ? "Living on borrowed time" : score <= 70 ? "Still works, shows its age" : "No urgent upgrade needed",
    monologue, summaryText: `TechSwipe Rig Roast (${score}/100): ${monologue}`,
    components: [
      { name: "CPU", detected: "Parsed from input", status: cpuScore <= 8 ? "critical" : cpuScore >= 20 ? "solid" : "aging", note: "Add exact generation (e.g. i5-1240P) for more detail." },
      { name: "Memory", detected: ramGb ? `${ramGb}GB ${ramType}`.trim() : "Unspecified", status: ramScore <= 10 ? "critical" : "solid", note: "16GB is today's comfortable minimum." },
      { name: "Storage", detected: hasHdd ? "HDD" : hasNvme ? "NVMe SSD" : hasSsd ? "SATA SSD" : "Unspecified", status: hasHdd ? "critical" : hasNvme ? "solid" : "aging", note: "SSDs drastically speed up boots and app launches." },
      { name: "Graphics", detected: "Parsed from input", status: gpuScore <= 6 ? "critical" : gpuScore >= 18 ? "solid" : "passable", note: "Dedicated GPUs matter for 3D CAD, ML, and gaming." },
      { name: "Thermals & Build", detected: wear ? `${wear} wear signal(s)` : "No issues noted", status: wear >= 2 ? "critical" : wear === 1 ? "aging" : "solid", note: "Cleaning vents helps restore boost clocks." }
    ],
    upgrades: [{ title: hasHdd ? "Switch to an SSD first" : "Aim for 16GB RAM minimum", detail: "Biggest real-world responsiveness jump per rupee." }]
  };
}

function renderRoastPanel() {
  return `
    <form class="form" id="roast-form">
      <div class="panel-title"><h2>Rig Roast</h2><p>Paste your current specs for a candid checkup and upgrade advice.</p></div>
      <div class="roast-presets">${ROAST_PRESETS.map((p) => `<button type="button" class="roast-preset-chip" data-roast-preset="${p.id}">${escapeHtml(p.label)}</button>`).join("")}</div>
      <label>Your current specs<textarea id="roast-input" rows="5">${escapeHtml(state.roastInput)}</textarea></label>
      <div class="tone-segment">${["gentle", "brutal", "engineer"].map((t) => `<button type="button" class="tone-btn ${state.roastTone === t ? "active" : ""}" data-roast-tone="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div>
      <button class="primary-btn roast-submit-btn">Run Rig Roast</button>
    </form>
  `;
}

function renderRoastReport() {
  const report = state.roastReport || analyzeRig(state.roastInput, state.roastTone);
  const ringColor = report.score >= 70 ? "var(--accent)" : report.score >= 40 ? "var(--warn)" : "var(--danger)";
  return `
    <article class="roast-report" id="roast-report-card">
      <div class="roast-report-top">
        <div>
          <span class="roast-tier-pill ${report.tierClass}">${escapeHtml(report.tierLabel)}</span>
          <h2>${escapeHtml(report.verdictTitle)}</h2>
        </div>
        <div class="roast-score-ring" style="--ring-pct:${report.score}; --ring-color:${ringColor};">
          <div class="roast-score-inner"><span class="roast-score-num">${report.score}</span><span class="roast-score-lbl">/ 100</span></div>
        </div>
      </div>
      <div class="roast-monologue-wrap">
        <div class="section-mini-head"><h3>Verdict</h3><button type="button" class="secondary-btn" id="copy-roast-btn">Copy</button></div>
        <blockquote class="roast-monologue">${escapeHtml(report.monologue)}</blockquote>
      </div>
      <div class="roast-autopsy-section">
        <div class="section-mini-head"><h3>Component breakdown</h3></div>
        <div class="roast-component-grid">
          ${report.components.map((c) => `<div class="roast-comp-card"><div class="roast-comp-top"><span class="roast-comp-name">${escapeHtml(c.name)}</span><span class="status-badge ${c.status}">${escapeHtml(c.status)}</span></div><div class="roast-comp-detected">${escapeHtml(c.detected)}</div><p class="roast-comp-note">${escapeHtml(c.note)}</p></div>`).join("")}
        </div>
      </div>
    </article>
  `;
}

function renderMatchMode() {
  const matches = getMatches();
  const item = matches.length ? matches[state.matchIndex % matches.length] : null;
  const img = item ? getProductImage(item) : null;
  root.innerHTML = `
    ${renderHeader()}
    <main class="app">
      <section class="match-stage">
        <div class="match-copy"><h2>Match Mode</h2><p>Swipe through matching hardware one at a time. Click the photo to inspect upgrade notes.</p></div>
        <div class="match-workspace">
          <div class="swipe-zone">
            ${item ? `
              <article class="tinder-card ${state.cardFlipped ? "flipped" : ""}" id="tinder-card">
                <div class="tinder-card-inner">
                  <div class="tinder-card-front">
                    <div class="photo-placeholder tinder-photo-box" style="cursor:pointer;"><span class="flip-hint-tag">Click to inspect</span><img src="${img.src}" alt="${escapeHtml(item.name)}" /></div>
                    <div class="tinder-info">
                      <div class="card-top"><div><p class="eyebrow">${escapeHtml(item.brand)}</p><h3>${escapeHtml(item.name)}</h3></div><div class="price">${formatPrice(item.price)}</div></div>
                      <p class="highlight">${escapeHtml(item.ram)} · ${escapeHtml(item.storage)}</p>
                    </div>
                  </div>
                  <div class="tinder-card-back">
                    <button type="button" class="secondary-btn tinder-photo-box">Back to photo</button>
                    <div class="upgrade-path-map"><p class="eyebrow">Specs &amp; trade-offs</p><p class="highlight">${escapeHtml(item.graphics)}</p><p class="row-con">${escapeHtml((item.cons && item.cons[0]) || "")}</p></div>
                  </div>
                </div>
              </article>
            ` : `<div class="tinder-card empty-card"><p>No matching products in budget.</p></div>`}
            <div class="swipe-actions">
              <button class="swipe-btn pass-btn" data-swipe="pass" aria-label="Pass">✕</button>
              <button class="swipe-btn like-btn" data-swipe="match" aria-label="Save">♥</button>
            </div>
          </div>
          <aside class="shortlist-drawer">
            <button class="drawer-toggle" id="drawer-toggle">Shortlist (${state.savedMatches.length})</button>
            ${state.drawerOpen ? `<div class="shortlist-body">${state.savedMatches.length ? state.savedMatches.map((s) => `<article class="mini-card"><button class="mini-remove" data-remove-id="${s.id}">✕</button><h4>${escapeHtml(s.name)}</h4><span>${formatPrice(s.price)}</span><button class="mini-detail" data-detail-id="${s.id}">Full specs</button></article>`).join("") : `<p class="empty-shortlist">Saved picks appear here.</p>`}</div>` : ""}
          </aside>
        </div>
      </section>
      ${renderFooter()}
    </main>
    ${renderThemePromptModal()}
  `;
}

function renderGta6Mode() {
  const res = state.gta6Result;
  root.innerHTML = `
    ${renderHeader()}
    <main class="app">
      <div class="gta6-hero"><h2 class="gta6-logo">GTA 6 Readiness Check</h2><p class="gta6-sub">Check predicted requirements and see upgrade options in your budget.</p></div>
      <section class="layout">
        <aside class="panel">
          <form class="form" id="gta6-form">
            <div class="gta6-presets-box"><p class="gta6-presets-label">Presets</p><div class="gta6-presets-grid">${GTA6_PRESETS.map((p) => `<button type="button" class="gta6-preset-pill" data-preset-id="${p.id}">${p.label}</button>`).join("")}</div></div>
            <div class="gta6-form-grid">
              <label>CPU<select id="gta6-cpu">${GTA6_CPU_TIERS.map((t) => `<option value="${t.value}" ${t.value === state.gta6Specs.cpu ? "selected" : ""}>${t.label}</option>`).join("")}</select></label>
              <label>GPU<select id="gta6-gpu">${GTA6_GPU_TIERS.map((t) => `<option value="${t.value}" ${t.value === state.gta6Specs.gpu ? "selected" : ""}>${t.label}</option>`).join("")}</select></label>
              <label>RAM<select id="gta6-ram">${GTA6_RAM_OPTIONS.map((r) => `<option value="${r}" ${r === state.gta6Specs.ram ? "selected" : ""}>${r}GB</option>`).join("")}</select></label>
              <label>Storage<select id="gta6-storage">${GTA6_STORAGE_TYPES.map((s) => `<option value="${s.value}" ${s.value === state.gta6Specs.storageType ? "selected" : ""}>${s.label}</option>`).join("")}</select></label>
            </div>
            <button type="button" class="primary-btn gta6-check-btn">Check readiness</button>
            <p class="gta6-disclaimer">Estimated requirements based on console hardware; Rockstar has not announced official PC specs.</p>
          </form>
        </aside>
        <section class="results">
          ${res ? `<div class="gta6-result-card"><div class="gta6-status-header"><div><span class="gta6-status-tag ${res.pass ? "pass" : "fail"}">${res.pass ? "Cleared for predicted GTA 6" : "Upgrade needed"}</span><h3>${escapeHtml(res.tier)}</h3></div><div class="gta6-score-circle" style="--score-color:${res.pass ? "var(--accent)" : "var(--danger)"}"><span class="gta6-score-num">${res.readiness}%</span><span class="gta6-score-sub">Score</span></div></div><div class="gta6-metrics-grid"><div class="gta6-metric-box"><span class="gta6-metric-lbl">Resolution</span><span class="gta6-metric-val">${res.targetRes}</span></div><div class="gta6-metric-box"><span class="gta6-metric-lbl">Framerate</span><span class="gta6-metric-val">${res.fpsTarget}</span></div><div class="gta6-metric-box"><span class="gta6-metric-lbl">Highest cleared</span><span class="gta6-metric-val">${escapeHtml(res.highestCleared)}</span></div></div></div><div class="grid">${gta6CapableLaptops().map(renderSecondaryCard).join("")}</div>` : `<div class="gta6-welcome-card"><h3>Pick a preset or enter your specs</h3><p>See predicted performance across GTA titles and capable hardware picks.</p></div>`}
        </section>
      </section>
      ${renderFooter()}
    </main>
    ${renderThemePromptModal()}
  `;
}

// ================= DETAIL MODAL =================
function showLaptopDetails(item) {
  const img = getProductImage(item);
  const retailer = getRetailerInfo(item);
  const price = getPriceDisplay(item);
  const meta = getHardwareMeta(item);
  let isSaved = state.savedMatches.some((s) => s.id === item.id);
  const overlay = document.createElement("div");
  overlay.className = "detail-overlay";
  overlay.innerHTML = `
    <article class="detail-modal">
      <button class="detail-close" aria-label="Close">×</button>
      <div class="detail-modal-media"><img src="${img.src}" alt="${escapeHtml(item.name)}" /></div>
      <div>
        <p class="eyebrow">${escapeHtml(item.brand)} · ${escapeHtml(item.category)}</p>
        <h2>${escapeHtml(item.name)}</h2>
      </div>
      <div class="price-block">
        <div class="price-line"><span class="price-amount">${escapeHtml(price.text)}</span><span class="price-retailer">at ${escapeHtml(retailer.name)}</span></div>
        <div class="price-meta"><span>Price checked ${escapeHtml(price.checked)}</span><a href="${retailer.url}" target="_blank" rel="noopener noreferrer">Check on ${escapeHtml(retailer.name)} ↗</a><a href="${retailer.altUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(retailer.altName)} ↗</a></div>
        <p class="price-disclaimer">${escapeHtml(price.note)} · Prices change in India, check retailer before buying.</p>
      </div>
      <div class="specs">
        <div class="spec"><b>CPU:</b> ${escapeHtml(item.cpu)}</div>
        <div class="spec"><b>RAM:</b> ${escapeHtml(item.ram)}</div>
        <div class="spec"><b>Storage:</b> ${escapeHtml(item.storage)}</div>
        <div class="spec"><b>Graphics:</b> ${escapeHtml(item.graphics)}</div>
        <div class="spec"><b>Display:</b> ${escapeHtml(item.screen)}</div>
        <div class="spec"><b>Weight:</b> ${escapeHtml(meta.weight)}</div>
        <div class="spec"><b>Battery:</b> ${escapeHtml(meta.battery)}</div>
        <div class="spec"><b>Ports:</b> ${escapeHtml(meta.ports)}</div>
      </div>
      <div class="modal-two-col">
        <div class="modal-info-box pros">
          <strong>Pros</strong>
          <ul>${(item.pros || ["Solid hardware for the price"]).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>
        </div>
        <div class="modal-info-box cons">
          <strong>Cons</strong>
          <ul>${(item.cons || ["Check live specs before buying"]).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="modal-two-col">
        <div class="modal-info-box"><strong>Best for</strong><span>${escapeHtml(meta.bestFor)}</span></div>
        <div class="modal-info-box"><strong>Not ideal for</strong><span>${escapeHtml(meta.notIdeal)}</span></div>
      </div>
      <div class="card-actions-row">
        <button class="${isSaved ? "secondary-btn btn-shortlisted" : "primary-btn"}" id="modal-shortlist-toggle">${isSaved ? "Shortlisted" : "Add to Shortlist"}</button>
        <a class="secondary-btn" href="${retailer.url}" target="_blank" rel="noopener noreferrer">Check retailer ↗</a>
        <button class="secondary-btn" id="modal-close-btn">Close</button>
      </div>
    </article>
  `;
  document.body.appendChild(overlay);
  const close = () => overlay.remove();
  overlay.querySelector(".detail-close").addEventListener("click", close);
  overlay.querySelector("#modal-close-btn").addEventListener("click", close);
  overlay.querySelector("#modal-shortlist-toggle").addEventListener("click", (ev) => {
    isSaved = !isSaved;
    state.savedMatches = isSaved
      ? (state.savedMatches.some((s) => s.id === item.id) ? state.savedMatches : [...state.savedMatches, item])
      : state.savedMatches.filter((s) => s.id !== item.id);
    persistShortlist();
    ev.currentTarget.textContent = isSaved ? "Shortlisted" : "Add to Shortlist";
    ev.currentTarget.className = isSaved ? "secondary-btn btn-shortlisted" : "primary-btn";
    const countEl = document.getElementById("header-shortlist-count");
    if (countEl) countEl.textContent = String(state.savedMatches.length);
    updateResultsOnly();
  });
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
}

// ================= RENDER & UPDATES =================
function updateResultsOnly() {
  if (state.activeTab === "Matchmaker") {
    const mount = document.getElementById("homepage-results");
    if (mount) mount.innerHTML = renderHomepageResults();
    const h2 = document.querySelector(".editorial-hero h2");
    if (h2) {
      const intent = inferCategoryFromQuery(state.query);
      h2.textContent = getHeroHeadingForCategory(state.activeCategory !== "All" ? state.activeCategory : intent.category);
    }
    return;
  }
  render();
}

function render() {
  if (state.activeTab === "Matchmaker") {
    renderHomepage();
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
    ${renderHeader()}
    <main class="app">
      <section class="layout">
        <aside class="panel">${state.activeTab === "Engineering" ? renderBranchPanel() : renderRoastPanel()}</aside>
        <section class="results">
          ${state.activeTab === "Rig Roast" ? `<div id="roast-report-mount">${renderRoastReport()}</div>` : ""}
          <div class="results-head"><div class="results-row"><h2>${state.activeTab === "Rig Roast" ? "Replacements in budget" : "Matching hardware"}</h2><p class="result-meta">${matches.length} matches · Page ${state.page} of ${totalPages}</p></div></div>
          <div class="grid">${visible.length ? visible.map(renderSecondaryCard).join("") : `<div class="empty-state"><h3>No matching products in budget</h3><p>Raise your budget ceiling to see options.</p></div>`}</div>
          <div class="pagination"><button class="page-btn" data-page="prev" ${state.page === 1 ? "disabled" : ""}>Previous</button><button class="page-btn" disabled>${state.page} / ${totalPages}</button><button class="page-btn" data-page="next" ${state.page === totalPages ? "disabled" : ""}>Next</button></div>
        </section>
      </section>
      ${renderFooter()}
    </main>
    ${renderThemePromptModal()}
  `;
}

function showToast(message) {
  const existing = document.querySelector(".sync-toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "sync-toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

// ================= EVENTS =================
function initGlobalEvents() {
  document.addEventListener("click", (event) => {
    const tabBtn = event.target.closest("[data-tab]");
    if (tabBtn) { state.activeTab = tabBtn.dataset.tab; state.page = 1; render(); return; }

    const catBtn = event.target.closest("[data-category]");
    if (catBtn) { state.activeCategory = catBtn.dataset.category; state.page = 1; state.visibleLimit = 6; render(); return; }

    const pageBtn = event.target.closest("[data-page]");
    if (pageBtn) {
      const total = Math.max(1, Math.ceil(getMatches().length / PAGE_SIZE));
      state.page = pageBtn.dataset.page === "next" ? Math.min(total, state.page + 1) : Math.max(1, state.page - 1);
      render();
      return;
    }

    const detailBtn = event.target.closest("[data-detail-id]");
    if (detailBtn) {
      const item = state.laptops.find((i) => i.id === Number(detailBtn.dataset.detailId));
      if (item) showLaptopDetails(item);
      return;
    }

    const saveBtn = event.target.closest("[data-shortlist-toggle]");
    if (saveBtn) {
      const id = Number(saveBtn.dataset.shortlistToggle);
      const item = state.laptops.find((i) => i.id === id);
      if (item) {
        const exists = state.savedMatches.some((s) => s.id === id);
        state.savedMatches = exists ? state.savedMatches.filter((s) => s.id !== id) : [...state.savedMatches, item];
        persistShortlist();
        showToast(exists ? "Removed from shortlist." : "Saved to shortlist.");
        render();
      }
      return;
    }

    if (event.target.closest("[data-action='show-more']")) {
      state.visibleLimit += 6;
      updateResultsOnly();
      return;
    }

    if (event.target.closest("[data-action='scroll-shortlist']")) {
      if (state.activeTab !== "Matchmaker") { state.activeTab = "Matchmaker"; render(); }
      const el = document.getElementById("compare-section");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (event.target.closest("[data-action='home']")) { state.activeTab = TABS[0]; state.page = 1; state.visibleLimit = 6; render(); return; }

    const themeBtn = event.target.closest("[data-theme-pref]");
    if (themeBtn) { applyTheme(themeBtn.dataset.themePref, true); return; }

    const choiceBtn = event.target.closest("[data-theme-choice]");
    if (choiceBtn) {
      const next = choiceBtn.dataset.themeChoice;
      state.pendingThemePref = next;
      applyTheme(next, false);
      document.querySelectorAll(".theme-choice").forEach((el) => {
        const sel = el.dataset.themeChoice === next;
        el.classList.toggle("selected", sel);
        el.setAttribute("aria-checked", sel ? "true" : "false");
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

    const swipeBtn = event.target.closest("[data-swipe]");
    if (swipeBtn) {
      const matches = getMatches();
      const item = matches.length ? matches[state.matchIndex % matches.length] : null;
      if (item && swipeBtn.dataset.swipe === "match" && !state.savedMatches.some((s) => s.id === item.id)) {
        state.savedMatches.push(item); persistShortlist();
      }
      state.matchIndex += 1; state.cardFlipped = false; render(); return;
    }

    if (event.target.closest(".tinder-photo-box")) {
      state.cardFlipped = !state.cardFlipped;
      const card = document.getElementById("tinder-card");
      if (card) card.classList.toggle("flipped", state.cardFlipped);
      return;
    }

    if (event.target.closest("#drawer-toggle")) { state.drawerOpen = !state.drawerOpen; render(); return; }

    const rem = event.target.closest("[data-remove-id]");
    if (rem) { state.savedMatches = state.savedMatches.filter((s) => s.id !== Number(rem.dataset.removeId)); persistShortlist(); render(); return; }

    const rp = event.target.closest("[data-roast-preset]");
    if (rp) {
      const preset = ROAST_PRESETS.find((p) => p.id === rp.dataset.roastPreset);
      if (preset) { state.roastInput = preset.specs; state.roastReport = analyzeRig(preset.specs, state.roastTone); render(); }
      return;
    }

    const tb = event.target.closest("[data-roast-tone]");
    if (tb) { state.roastTone = tb.dataset.roastTone; state.roastReport = analyzeRig(state.roastInput, state.roastTone); render(); return; }

    if (event.target.closest("#copy-roast-btn")) {
      const report = state.roastReport || analyzeRig(state.roastInput, state.roastTone);
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(report.summaryText).then(() => showToast("Copied to clipboard."));
      return;
    }

    const gp = event.target.closest(".gta6-preset-pill");
    if (gp) {
      const preset = GTA6_PRESETS.find((p) => p.id === gp.dataset.presetId);
      if (preset) { state.gta6Specs = { cpu: preset.cpu, gpu: preset.gpu, ram: preset.ram, storageType: preset.storageType }; state.gta6Result = gta6Evaluate(state.gta6Specs); render(); }
      return;
    }

    if (event.target.closest(".gta6-check-btn")) {
      state.gta6Result = gta6Evaluate(state.gta6Specs); render(); return;
    }
  });

  document.addEventListener("input", (event) => {
    const t = event.target;
    if (t.id === "budget") {
      state.budget = Number(t.value);
      document.querySelectorAll(".budget-value").forEach((el) => { el.textContent = formatBudget(state.budget); });
      state.page = 1;
      state.visibleLimit = 6;
      updateResultsOnly();
    } else if (t.id === "query") {
      state.query = t.value;
      state.page = 1;
      state.visibleLimit = 6;
      updateResultsOnly();
    } else if (t.id === "roast-input") {
      state.roastInput = t.value;
    }
  });

  document.addEventListener("change", (event) => {
    const t = event.target;
    if (t.id === "os-select") { state.phoneSync = t.value; state.page = 1; updateResultsOnly(); }
    else if (t.id === "branch") { state.branch = t.value; state.page = 1; render(); }
    else if (t.id === "purpose") { state.purpose = t.value; state.page = 1; render(); }
    else if (t.id === "gta6-cpu") state.gta6Specs.cpu = t.value;
    else if (t.id === "gta6-gpu") state.gta6Specs.gpu = t.value;
    else if (t.id === "gta6-ram") state.gta6Specs.ram = t.value;
    else if (t.id === "gta6-storage") state.gta6Specs.storageType = t.value;
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "matcher-form") {
      event.preventDefault();
      const qEl = document.getElementById("query");
      if (qEl) state.query = qEl.value;
      state.page = 1;
      updateResultsOnly();
    } else if (event.target.id === "roast-form") {
      event.preventDefault();
      const rEl = document.getElementById("roast-input");
      if (rEl) state.roastInput = rEl.value;
      state.roastReport = analyzeRig(state.roastInput, state.roastTone);
      render();
    }
  });
}

if (!window.__techswipeEventsInitialized) {
  initGlobalEvents();
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq && mq.addEventListener) {
      mq.addEventListener("change", () => { if (state.themePref === "system") applyTheme("system", false); });
    }
  }
  window.__techswipeEventsInitialized = true;
}

applyTheme(state.themePref, false);

fetch("./electronicsData.json")
  .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
  .then((electronics) => {
    state.laptops = electronics;
    render();
  })
  .catch((err) => {
    root.innerHTML = `<main class="app"><div class="error"><h1>Could not load the catalog</h1><p>${escapeHtml(err.message)}</p></div></main>`;
  });
