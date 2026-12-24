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
  ["Primary text on canvas", "#F5F4F0", "#1A1916", 4.5],
  ["Secondary prose on canvas", "#CFCBC1", "#1A1916", 4.5],
  ["Muted labels on canvas", "#B4AFA3", "#1A1916", 4.5],
  ["Quiet labels on canvas", "#959084", "#1A1916", 4.5],
  ["Primary text on raised", "#F5F4F0", "#2A2824", 4.5],
  ["Secondary on raised", "#CFCBC1", "#2A2824", 4.5],
  ["Labels on raised", "#B4AFA3", "#2A2824", 4.5],
  ["Quiet labels on raised", "#959084", "#2A2824", 4.5],
  ["Primary text on panel", "#F5F4F0", "#3A3731", 4.5],
  ["Secondary on panel", "#CFCBC1", "#3A3731", 4.5],
  ["Labels on panel", "#B4AFA3", "#3A3731", 4.5],
  ["CTA ink on bone button", "#1A1916", "#F5F4F0", 4.5],
  ["Ink on light panel", "#1A1916", "#F5F4F0", 4.5],
  ["Secondary ink on light panel", "#3A3731", "#F5F4F0", 4.5],
  ["Body ink on warm paper", "#3A3731", "#E5E2DB", 4.5],
  ["Label ink on warm paper", "#58544B", "#E5E2DB", 4.5],
  ["Hairline on canvas", "#767166", "#1A1916", 3],
  ["Input border on raised", "#767166", "#2A2824", 3],
  ["Display heading on canvas", "#F5F4F0", "#1A1916", 3],
  ["Chart bar 50 on canvas", "#F5F4F0", "#1A1916", 3],
  ["Chart bar 200 on canvas", "#CFCBC1", "#1A1916", 3],
  ["Chart bar 400 on canvas", "#959084", "#1A1916", 3],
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
