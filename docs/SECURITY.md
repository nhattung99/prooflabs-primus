# Security model

- No credential field or secret is sent to the browser. `.env.example` names server-only variables; do not rename them with `NEXT_PUBLIC_`.
- Demo history redacts credential-like JSON header values and sensitive-looking URL query parameters. Invalid header JSON is not saved. Do not place secrets in URL path segments or paste them into the inspector.
- The sample API URL is read-only display data. The demo button does not make network requests, so there is no open proxy or SSRF surface in this MVP.
- The JSON inspector runs `JSON.parse` locally, does not call external services, and labels parsed input as unverified. Do not paste credentials or sensitive payloads into a shared browser profile.
- POST /api/live requires a private operator bearer token and rejects request bodies. Its cooldown is per process. Keep the public deployment disabled until shared quotas and access controls are available.
- Before supporting custom destinations: validate input with Zod, enforce HTTPS and host allowlists, reject private/link-local destinations after DNS resolution, recheck redirects, set timeouts and body limits, redact secrets, rate-limit, and bind signing to a validated request schema.
- Never infer on-chain verification from a local SDK result. Verify official deployment addresses and chain support at implementation time.

- The `attest:sample` script reads `PRIMUS_APP_ID` and `PRIMUS_APP_SECRET` from ignored `.env.local`, uses the SDK WASM backend, and sends only its fixed public Coinbase Bitcoin/USD request to Primus. It is a local CLI flow, not a public API. Never add these credentials to the browser or an unauthenticated production endpoint.
