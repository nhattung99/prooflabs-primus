# Deployment and Live mode

[Production Playground](https://primus-prooflab.vercel.app/playground) · [Source](https://github.com/nhattung99/prooflabs-primus)

Demo runs locally. Live mode runs the Core SDK on the server for a fixed Coinbase BTC/USD request. It checks the signature and the selected wallet recipient. Enterprise and Network remain walkthroughs.

## Enable Live on Vercel

In primus-prooflab → Settings → Environment Variables, set these three server variables for Production.

- PRIMUS_APP_ID — the project ID from Primus Developer Hub.
- PRIMUS_APP_SECRET — the matching project secret. Never enter it in the browser.
- PROOFLAB_TOKEN — a separate random operator token with at least 32 characters after trimming whitespace. Generate one locally with Node.js using crypto.randomBytes(32).toString("hex"). Store it privately. Paste only the value, without quotes or a Bearer prefix.

Never use a NEXT_PUBLIC_ prefix. Redeploy Production after changes. Vercel Ready refers to deployment status. Check /api/live on the production domain for configured and issues. This check reports missing settings and runtime files without exposing values or using Primus quota.

Open Playground → Live mode, connect an EVM wallet, enter the production operator token and select Generate & Verify. This consumes Primus quota. A signed result matching the wallet confirms the end-to-end flow. The token is for trusted operators only. The cooldown is per process.

## Troubleshooting

- HTTP 503 — follow the reported setup issue. The old Live access is disabled message meant the server token was absent, blank or shorter than 32 characters.
- HTTP 401 — the provided token does not match the deployed token. Local and production tokens may differ.
- HTTP 400 — check the wallet recipient. The endpoint accepts no custom body.
- HTTP 429 — wait a minute before retrying.
- HTTP 502 — check Primus credentials, quota, SDK and service availability.

PRIMUS_RPC_URL, PRIMUS_VERIFIER_ADDRESS and PRIMUS_CHAIN_ID are optional for a separate read-only contract check. No chain transaction is submitted.

## Deployment commands

Run npm test, npm run lint and npm run build before publishing. On a linked checkout, npm run deploy:live pushes main and deploys using existing Vercel variables. Only use npm run deploy:live -- --sync-secrets to intentionally overwrite all three production variables from .env.local. Verify the production domain after deployment.
