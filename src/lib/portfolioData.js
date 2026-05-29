import { defaultPortfolioData } from "./defaultPortfolioData";
import { getPortfolioOverrides } from "./storage";

function deepMerge(target, source) {
  if (Array.isArray(source)) return source;
  if (source && typeof source === "object") {
    const out = { ...(target || {}) };
    for (const key of Object.keys(source)) {
      out[key] = deepMerge(out[key], source[key]);
    }
    return out;
  }
  return source;
}

export function getPortfolioData() {
  const overrides = getPortfolioOverrides();
  return deepMerge(defaultPortfolioData, overrides);
}

