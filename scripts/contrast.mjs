function lin(c) {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function lum(hex) {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(a, b) {
  const L1 = lum(a);
  const L2 = lum(b);
  const [hi, lo] = L1 > L2 ? [L1, L2] : [L2, L1];
  return (hi + 0.05) / (lo + 0.05);
}

const pairs = [
  ["Primary text on canvas", "#F5F5F7", "#0C0C0E", 4.5],
  ["Secondary prose on canvas", "#C5C6CC", "#0C0C0E", 4.5],
  ["Muted labels on canvas", "#A1A2A8", "#0C0C0E", 4.5],
  ["Quiet labels on canvas", "#7c7d84", "#0C0C0E", 4.5],
  ["Primary text on raised", "#F5F5F7", "#16171A", 4.5],
  ["Secondary on raised", "#C5C6CC", "#16171A", 4.5],
  ["Labels on raised", "#A1A2A8", "#16171A", 4.5],
  ["Quiet labels on raised", "#7c7d84", "#16171A", 4.5],
  ["Primary text on panel", "#F5F5F7", "#25262B", 4.5],
  ["Secondary on panel", "#C5C6CC", "#25262B", 4.5],
  ["Labels on panel", "#A1A2A8", "#25262B", 4.5],
  ["CTA ink on bone button", "#0C0C0E", "#F5F5F7", 4.5],
  ["Ink on light panel", "#0C0C0E", "#F5F5F7", 4.5],
  ["Secondary ink on light panel", "#25262B", "#F5F5F7", 4.5],
  ["Body ink on warm paper", "#25262B", "#E2E2E6", 4.5],
  ["Label ink on warm paper", "#3A3B40", "#E2E2E6", 4.5],
  ["Hairline on canvas", "#55565c", "#0C0C0E", 3],
  ["Input border on raised", "#55565c", "#16171A", 3],
  ["Display heading on canvas", "#F5F5F7", "#0C0C0E", 3],
  ["Chart bar 50 on canvas", "#F5F5F7", "#0C0C0E", 3],
  ["Chart bar 200 on canvas", "#C5C6CC", "#0C0C0E", 3],
  ["Chart bar 400 on canvas", "#7c7d84", "#0C0C0E", 3],
];

let failed = 0;
for (const [name, fg, bg, min] of pairs) {
  const ratio = contrast(fg, bg);
  const ok = ratio >= min;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${ratio.toFixed(2)}:1  (min ${min}:1)  ${name}  ${fg} on ${bg}`);
}
if (failed) {
  console.error(`\n${failed} pair(s) below target`);
  process.exit(1);
}
console.log("\nAll core pairs meet WCAG targets.");
