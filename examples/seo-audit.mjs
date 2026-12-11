// seo-audit.mjs — technical SEO + AI/GEO readiness audit (0-100 score).
// Usage: node examples/seo-audit.mjs [url]
// Free preview endpoint, no key needed.
const url = process.argv[2] ?? "https://plucklive.com";
const res = await fetch(
  `https://plucklive.com/api/v1/seo-meta-audit?url=${encodeURIComponent(url)}`,
  { headers: { Accept: "application/json" } }
);
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(await res.json(), null, 2));
