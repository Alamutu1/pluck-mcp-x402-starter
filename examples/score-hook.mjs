// score-hook.mjs — score a 3-second TikTok Shop video hook (0-3 scale).
// Usage: node examples/score-hook.mjs "Your hook text here" [product]
// Free preview endpoint, no key needed.
const hook = process.argv[2] ?? "Stop losing money on TikTok Shop violations";
const product = process.argv[3] ?? "Skincare serum";
const qs = new URLSearchParams({ hook, product });
const res = await fetch(`https://plucklive.com/api/v1/score-hook?${qs}`, {
  headers: { Accept: "application/json" },
});
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(await res.json(), null, 2));
