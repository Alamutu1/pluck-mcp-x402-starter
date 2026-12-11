// tiktok-compliance.mjs — check a TikTok Shop script against US policy rules.
// Usage: node examples/tiktok-compliance.mjs "Your script text here"
// Free preview endpoint, no key needed.
const script = process.argv[2] ?? "This serum will change your life in 7 days, guaranteed results";
const res = await fetch(
  `https://plucklive.com/api/v1/tiktok-compliance?script=${encodeURIComponent(script)}`,
  { headers: { Accept: "application/json" } }
);
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(await res.json(), null, 2));
