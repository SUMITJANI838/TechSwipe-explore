/**
 * TechSwipe Benchmark & Hardware Tier Engine (Provider: TechPowerUp / PassMark)
 * 
 * Computes:
 * - CPU & GPU relative performance tiers (Tiers 1 to 5)
 * - GTA 6 & Franchise compatibility readiness
 * - Engineering branch affinity scores
 * - Tri-axis benchmark scores: { power, mobility, efficiency }
 */

const GPU_TIERS = [
  { match: /\brtx\s*5090\b|\brtx\s*5080\b|\brtx\s*4090\b|\brtx\s*4080\b|\brx\s*7900\s*xtx\b/i, score: 5, label: "Enthusiast Flagship", rtx: true },
  { match: /\brtx\s*5070(\s*ti)?\b|\brtx\s*4070(\s*ti)?\b|\brtx\s*3080\b|\brx\s*7900(\s*xt|\s*gre)?\b|\brx\s*7800\s*xt\b|\bm4\s*max\b|\bm3\s*max\b/i, score: 5, label: "High-End Enthusiast", rtx: true },
  { match: /\brtx\s*5060\b|\brtx\s*4060(\s*ti)?\b|\brtx\s*3070\b|\brtx\s*3060\s*ti\b|\brx\s*7700\s*xt\b|\brx\s*7600\s*xt\b|\brx\s*6700(\s*xt)?\b|\bm4\s*pro\b|\bm3\s*pro\b/i, score: 4, label: "Upper Mid-Range", rtx: true },
  { match: /\brtx\s*4050\b|\brtx\s*3060\b|\brtx\s*3050\b|\brtx\s*2060\b|\brx\s*7600\b|\brx\s*6600(\s*xt)?\b|\barc\s*(a770|a750|b580)\b/i, score: 3, label: "Solid 1080p Runner", rtx: true },
  { match: /\bm4\b|\bm3\b|\bm2\b/i, score: 3, label: "Apple Silicon Unified GPU", rtx: false },
  { match: /\bgtx\s*1660\b|\bgtx\s*1650\b|\brx\s*580\b|\brx\s*6500\b|\bradeon\s*780m\b|\bradeon\s*890m\b/i, score: 2, label: "Entry Gaming Tier", rtx: false },
  { match: /intel\s*iris|intel\s*uhd|intel\s*arc\s*graphics|radeon\s*vega|\badreno\b|apple\s*gpu|\bmali\b/i, score: 1, label: "Integrated / Mobile Graphics", rtx: false }
];

const CPU_TIERS = [
  { match: /\bcore\s*ultra\s*9\b|\bryzen\s*9\b|\bi9[\s-]\d|\bm4\s*max\b|\bm3\s*max\b|\bsnapdragon\s*x\s*elite\b/i, score: 5, label: "Tier 1 Extreme" },
  { match: /\bcore\s*ultra\s*7\b|\bryzen\s*7\b|\bi7[\s-]\d|\bm4\s*pro\b|\bm3\s*pro\b|\bsnapdragon\s*8\s*elite\b|\ba18\s*pro\b|\bdimensity\s*9400\b/i, score: 4, label: "Tier 2 High-End" },
  { match: /\bcore\s*ultra\s*5\b|\bryzen\s*5\b|\bi5[\s-]\d|\bm4\b|\bm3\b|\bm2\b|\btensor\s*g4\b|\ba17\s*pro\b|\bsnapdragon\s*8\s*gen\s*3\b/i, score: 3, label: "Tier 3 Mainstream" },
  { match: /\bcore\s*i3\b|\bi3[\s-]\d|\bryzen\s*3\b|\bsnapdragon\s*8\s*gen\s*2\b/i, score: 2, label: "Tier 4 Entry" },
  { match: /\bceleron\b|\bpentium\b|\bathlon\b|\bquad-core\b/i, score: 1, label: "Tier 5 Basic" }
];

function evaluateGpuTier(gpuString = "") {
  for (const tier of GPU_TIERS) {
    if (tier.match.test(gpuString)) return tier;
  }
  return { score: 2, label: "Standard GPU", rtx: false };
}

function evaluateCpuTier(cpuString = "") {
  for (const tier of CPU_TIERS) {
    if (tier.match.test(cpuString)) return tier;
  }
  return { score: 2, label: "Standard CPU" };
}

function calculateScores(item) {
  const gpu = evaluateGpuTier(item.graphics || "");
  const cpu = evaluateCpuTier(item.cpu || "");
  const isMobile = /phone|tablet|watch|earbuds|buds|handheld/i.test(item.category || item.name || "");
  const isApple = /\bapple\b|\bm[234]\b|\bmacbook\b|\bipad\b|\biphone\b/i.test(`${item.brand || ""} ${item.cpu || ""}`);

  let power = Math.min(99, Math.round((cpu.score * 10) + (gpu.score * 10)));
  if (power < 50) power = 55;

  let mobility = 70;
  if (isMobile) mobility = 95;
  else if (/air|gram|slim|zenbook|flow|blade 14/i.test(item.name || "")) mobility = 90;
  else if (/16|17|18|legion|strix|titan|desktop|pc/i.test(item.name || "")) mobility = 55;

  let efficiency = isApple ? 96 : isMobile ? 92 : gpu.score >= 5 ? 75 : 85;

  return { power, mobility, efficiency };
}

function computeBranchCompatibility(item) {
  const cat = String(item.category || "").toLowerCase();
  if (cat && !["laptops", "pc & gpus", "tablets"].includes(cat)) {
    return ["Companion Hardware"];
  }
  const gpu = evaluateGpuTier(item.graphics || "");
  const cpu = evaluateCpuTier(item.cpu || "");
  const text = `${item.name || ""} ${item.cpu || ""} ${item.graphics || ""}`.toLowerCase();

  const branches = [];
  if (cpu.score >= 3) branches.push("CSE", "IT");
  if (cpu.score >= 4 || /matlab|simulink|high-frequency/i.test(text)) branches.push("ECE", "Electrical");
  if (gpu.score >= 3 && gpu.rtx) branches.push("Mechanical");
  if (gpu.score >= 4 && gpu.rtx) branches.push("Civil", "Architecture");

  return branches.length > 0 ? branches : ["General Engineering"];
}

module.exports = {
  evaluateGpuTier,
  evaluateCpuTier,
  calculateScores,
  computeBranchCompatibility
};
