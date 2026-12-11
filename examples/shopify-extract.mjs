// shopify-extract.mjs — structured Shopify / ecommerce product extraction.
// Usage: node examples/shopify-extract.mjs [product-url]
// Free preview endpoint, no key needed.
const url = process.argv[2] ?? "https://plucklive.com/for/skincare";
const res = await fetch(
  `https://plucklive.com/api/v1/shopify-extract?url=${encodeURIComponent(url)}`,
  { headers: { Accept: "application/json" } }
);
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(await res.json(), null, 2));
