// x402-payment-required.mjs — see the x402 pay-per-call handshake.
// Calls the paid endpoint WITHOUT paying: Pluck answers HTTP 402 with the
// exact payment details (network, amount, asset, payTo). Nothing is spent.
// To actually pay, sign the 402 with an x402 client (e.g. x402-fetch) using a
// Base USDC wallet, or send a free key as x-pluck-key (mint one at
// https://plucklive.com/api/keys/free — free, 30 days, 100 calls/day).
// Usage: node examples/x402-payment-required.mjs
const res = await fetch(
  "https://plucklive.com/api/x402/url-markdown?url=" +
    encodeURIComponent("https://plucklive.com"),
  { headers: { Accept: "application/json" } }
);
const body = await res.json();
console.log(`HTTP ${res.status}`);
console.log(JSON.stringify(
  {
    x402Version: body.x402Version,
    error: body.error,
    accepts: (body.accepts ?? []).map((a) => ({
      scheme: a.scheme,
      network: a.network,
      amount: a.amount,
      asset: a.asset,
      payTo: a.payTo,
    })),
  },
  null,
  2
));
