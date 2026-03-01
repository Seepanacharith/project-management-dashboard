import { RISK_LEVELS } from "../data/initialProject";

export const fmtM = (n) => "$" + (n / 1_000_000).toFixed(2) + "M";
export const rand = (a, b) => Math.random() * (b - a) + a;
export const randI = (a, b) => Math.floor(rand(a, b + 1));

export const riskIndex = (r) => RISK_LEVELS.indexOf(r);
export const clampRisk = (i) => RISK_LEVELS[Math.max(0, Math.min(3, i))];
