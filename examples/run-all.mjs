// run-all.mjs — Pluck MCP + x402 starter: live demo (free preview endpoints).
// Calls Pluck's live /api/v1/* preview endpoints (no key, no payment) and shows
// the x402 pay-per-call flow (402 response, no payment made).
// Usage: node examples/run-all.mjs
// Requires: Node 18+ (uses global fetch). No dependencies.

const BASE = "https://plucklive.com";

async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  return { status: res.status, body };
}

const calls = [
  {
    name: "url-markdown",
    desc: "URL-to-Markdown extractor",
    url: `${BASE}/api/v1/url-markdown?url=${encodeURIComponent("https://plucklive.com")}`,
  },
  {
    name: "seo-meta-audit",
    desc: "Technical SEO + AI/GEO readiness audit (0-100)",
    url: `${BASE}/api/v1/seo-meta-audit?url=${encodeURIComponent("https://plucklive.com")}`,
  },
  {
    name: "score-hook",
    desc: "3-second TikTok Shop hook scorer (0-3 scale)",
    url:
      `${BASE}/api/v1/score-hook?hook=${encodeURIComponent("Stop losing money on TikTok Shop violations")}` +
      `&product=${encodeURIComponent("Skincare serum")}`,
  },
  {
    name: "shopify-extract",
    desc: "Shopify / ecommerce product extractor",
    url: `${BASE}/api/v1/shopify-extract?url=${encodeURIComponent("https://plucklive.com/for/skincare")}`,
  },
  {
    name: "tiktok-compliance",
    desc: "TikTok Shop script compliance check",
    url: `${BASE}/api/v1/tiktok-compliance?script=${encodeURIComponent(
      "This serum will change your life in 7 days, guaranteed results"
    )}`,
  },
];

const results = { capturedAt: new Date().toISOString(), source: BASE, calls: {} };

for (const call of calls) {
  const { status, body } = await getJson(call.url);
  results.calls[call.name] = { description: call.desc, url: call.url, status, body };
  console.log(`\n== ${call.name} (HTTP ${status}) ==`);
  console.log(JSON.stringify(body, null, 2));
}

// x402 demo: the paid endpoint answers 402 with payment details. No payment is
// made here — this only shows the pay-per-call handshake.
const x402 = await getJson(`${BASE}/api/x402/url-markdown?url=${encodeURIComponent("https://plucklive.com")}`);
const accepts = Array.isArray(x402.body?.accepts) ? x402.body.accepts : [];
results.calls["x402-payment-required"] = {
  description: "x402 pay-per-call handshake (402, no payment made)",
  url: `${BASE}/api/x402/url-markdown?url=https://plucklive.com`,
  status: x402.status,
  body: {
    x402Version: x402.body?.x402Version,
    error: x402.body?.error,
    accepts: accepts.map((a) => ({
      scheme: a.scheme,
      network: a.network,
      amount: a.amount,
      asset: a.asset,
      payTo: a.payTo,
    })),
  },
};
console.log(`\n== x402-payment-required (HTTP ${x402.status}) ==`);
console.log(JSON.stringify(results.calls["x402-payment-required"].body, null, 2));

console.log("\nDone. Full output saved to examples/sample-output.json");
await import("node:fs/promises").then((fs) =>
  fs.writeFile(new URL("./sample-output.json", import.meta.url), JSON.stringify(results, null, 2) + "\n")
);
