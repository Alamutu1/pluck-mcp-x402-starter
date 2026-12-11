# Pluck MCP tools (23)

Live server: `https://plucklive.com/api/mcp` — Streamable HTTP, server `pluck-mcp` v1.5.1.
Verified live 11 Dec 2026 via `initialize` + `tools/list`.

| Tool | What it does |
| --- | --- |
| `extract_url_markdown` | Clean Markdown, headings, price, links & JSON-LD from any public URL |
| `detect_store_tech_stack` | Detect a store's tech stack |
| `classify_buyer_intent` | Classify buyer intent |
| `audit_seo_geo_meta` | Technical SEO + AI/GEO readiness audit (0-100) |
| `verify_email` | Verify an email address |
| `inspect_domain_intel` | Domain intelligence |
| `inspect_github_repo` | Inspect a GitHub repo |
| `extract_reddit_thread` | Extract a Reddit thread |
| `extract_shopify_product` | Structured Shopify / ecommerce product extraction |
| `check_tiktok_compliance` | TikTok Shop script compliance check |
| `score_tiktok_hook` | Score a 3-second TikTok Shop hook (0-3) |
| `generate_tiktok_script` | Generate a TikTok script |
| `generate_objection_replies` | Generate objection replies |
| `audit_product_url` | Audit a product URL |
| `ask_product_host` | Ask the Pluck product host |
| `batch_verify_emails` | Batch email verification |
| `batch_extract_urls` | Batch URL-to-Markdown |
| `full_store_audit` | Full store audit ($0.15 per call via x402) |
| `tiktok_campaign_pack` | 7-day TikTok campaign pack ($0.25 per call via x402) |
| `enrich_company` | B2B company enrichment |
| `batch_enrich_companies` | Batch company enrichment |
| `scan_store_compliance` | TikTok Shop store compliance scan |
| `list_live_drops` | List live Pluck drops |

Most tools are also available as pay-per-call REST endpoints under
`https://plucklive.com/api/x402/*` (Base USDC, x402 v2) and as free
preview endpoints under `https://plucklive.com/api/v1/*`.
See `examples/` for runnable demos.
