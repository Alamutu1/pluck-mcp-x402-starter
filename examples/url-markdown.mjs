// url-markdown.mjs — fetch clean Markdown + metadata for any public URL.
// Usage: node examples/url-markdown.mjs [url]
// Free preview endpoint, no key needed.
const url = process.argv[2] ?? "https://plucklive.com";
const res = await fetch(
  `https://plucklive.com/api/v1/url-markdown?url=${encodeURIComponent(url)}`,
  { headers: { Accept: "application/json" } }
);
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(await res.json(), null, 2));
