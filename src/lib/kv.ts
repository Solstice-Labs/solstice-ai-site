export const CTXS = [4, 16, 32, 128, 262, 512, 1000] as const;

export const KVREF = {
  fp16: 88.4,
  fp8: 44.2,
  turbo4: 88.4 / 3.8,
  turbo3: 88.4 / 4.3,
  turbo2: 88.4 / 6.4,
  headline: 12.4,
} as const;

export type KvMode = keyof typeof KVREF;

export const KVLABEL: Record<KvMode, string> = {
  fp16: "FP16",
  fp8: "FP8",
  turbo4: "Turbo 4-bit",
  turbo3: "Turbo 3-bit",
  turbo2: "Turbo 2-bit",
  headline: "Published headline",
};

export function kvAt(ctxK: number, mode: KvMode): number {
  return KVREF[mode] * (ctxK / 1000);
}

export function qualityRetention(bits: number, calibrated: boolean): number {
  let q = 100 - 2.6 * Math.pow(8 - bits, 1.55);
  if (calibrated) q += Math.min(3.2, (8 - bits) * 0.7);
  return clamp(q, 52, 99.4);
}

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v;
}
