export function fmtNum(v: number, compact = false): string {
  if (!compact) return v.toLocaleString("en-US");
  if (v >= 1e9) {
    const b = (v / 1e9).toFixed(1);
    return (b.endsWith(".0") ? b.slice(0, -2) : b) + "B";
  }
  if (v >= 1e6) {
    const m = (v / 1e6).toFixed(1);
    return (m.endsWith(".0") ? m.slice(0, -2) : m) + "M";
  }
  if (v >= 1e3) {
    const k = (v / 1e3).toFixed(1);
    return (k.endsWith(".0") ? k.slice(0, -2) : k) + "K";
  }
  return String(v);
}

export function fmtK(n: number): string {
  if (!n) return "0";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}
