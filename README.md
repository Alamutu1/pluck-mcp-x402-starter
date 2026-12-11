# Pluck MCP + x402 Starter

A clean, working starter kit for [Pluck](https://plucklive.com) — 23 ecommerce / TikTok Shop agent tools over MCP, plus pay-per-call APIs over x402 (Base USDC) and Tempo MPP. No dependencies, Node 18+ only.

> Built as an open-source example for a Pluck Taskmarket bounty.

## What Pluck is

[Pluck](https://plucklive.com) ([agents page](https://plucklive.com/agents)) is a TikTok Shop compliance guard and ecommerce agent API: URL-to-Markdown, Shopify product extraction, SEO/GEO audits, and a TikTok 3-second hook scorer, exposed as a Streamable HTTP MCP server and as pay-per-call `/api/x402/*` endpoints.

## 1. Use Pluck in Claude Code / Cursor (MCP)

Copy-paste install:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Or add this repo's `.mcp.json` to your project (Claude Code / Cursor read it automatically):

```json
{
  "mcpServers": {
    "pluck": { "type": "http", "url": "https://plucklive.com/api/mcp" }
  }
}
```

That gives your agent 23 tools (see [docs/MCP-TOOLS.md](docs/MCP-TOOLS.md)): `extract_url_markdown`, `audit_seo_geo_meta`, `score_tiktok_hook`, `extract_shopify_product`, `check_tiktok_compliance`, `scan_store_compliance`, and more. The official MCP server is `com.plucklive/pluck`.

## 2. Run the agent scripts (free preview, no key)

```bash
node examples/run-all.mjs
```

This calls Pluck's live `/api/v1/*` preview endpoints — no signup, no key, no payment — and prints real JSON for: URL-to-Markdown, SEO/GEO audit, TikTok hook score, Shopify extract, and TikTok compliance. It also shows the x402 handshake (HTTP 402 with payment details, no payment made).

Individual examples:

```bash
node examples/url-markdown.mjs https://plucklive.com
node examples/seo-audit.mjs https://plucklive.com
node examples/score-hook.mjs "Stop losing money on TikTok Shop violations" "Skincare serum"
node examples/shopify-extract.mjs https://plucklive.com/for/skincare
node examples/tiktok-compliance.mjs "This serum will change your life in 7 days, guaranteed results"
node examples/x402-payment-required.mjs
```

## 3. Real sample output (captured live, 11 Dec 2026)

Full output: [examples/sample-output.json](examples/sample-output.json). Highlights from the live run:

```json
// seo-meta-audit — https://plucklive.com
{ "seoGeoScore": 76, "grade": "B", "h1Count": 1, "hasLlmsTxt": true }

// score-hook — "Stop losing money on TikTok Shop violations"
{ "score": 0.16, "verdict": "weak", "engine": "gemini-decision-1" }

// tiktok-compliance — guaranteed-results script
{ "safe": false, "riskLevel": "high",
  "violations": [{ "rule": "Exaggerated before/after or overnight guarantee",
                   "probability": 0.962 }] }
```

```bash
$ node examples/run-all.mjs
== url-markdown (HTTP 200) ==
== seo-meta-audit (HTTP 200) ==
== score-hook (HTTP 200) ==
== shopify-extract (HTTP 200) ==
== tiktok-compliance (HTTP 200) ==
== x402-payment-required (HTTP 402) ==
```

## 4. Pay-per-call with x402 (optional)

The same tools are available as paid endpoints under `/api/x402/*` — e.g. `url-markdown` costs $0.002, `seo-meta-audit` $0.005, `score-hook` $0.01, all in Base USDC via x402 v2 (or Tempo MPP). Calling one without paying returns HTTP 402 with the exact payment details:

```json
{ "x402Version": 2, "error": "Payment Required via x402 v2 (Base USDC)...",
  "accepts": [{ "scheme": "exact", "network": "eip155:8453",
                "amount": "2000", "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
                "payTo": "0xF6e3166Bf52751813215A0e2BF2f96B6f7DdC228" }] }
```

Run `node examples/x402-payment-required.mjs` to see it. To pay, use an x402 client with a Base USDC wallet, or mint a free 30-day key (100 calls/day, no card, no wallet) at https://plucklive.com/api/keys/free and send it as the `x-pluck-key` header.

## Links

- Pluck: https://plucklive.com
- Pluck agents / MCP docs: https://plucklive.com/agents
- MCP server: https://plucklive.com/api/mcp
- OpenAPI: https://plucklive.com/openapi.json

## License

MIT — see [LICENSE](LICENSE).
