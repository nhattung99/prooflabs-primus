# Security model

- No credential field or secret is sent to the browser. `.env.example` names server-only variables; do not rename them with `NEXT_PUBLIC_`.
- Demo history redacts credential-like JSON header values and sensitive-looking URL query parameters. Invalid header JSON is not saved. Do not place secrets in URL path segments or paste them into the inspector.
- The sample API URL is read-only display data. The demo button does not make network requests, so there is no open proxy or SSRF surface in this MVP.
- The JSON inspector runs `JSON.parse` locally, does not call external services, and labels parsed input as unverified. Do not paste credentials or sensitive payloads into a shared browser profile.
- There is no authentication, server persistence, signing endpoint, or rate-limited live endpoint because those features are not present.
- Before adding a live backend: validate input with Zod, enforce HTTPS and host allowlists, reject private/link-local destinations after DNS resolution, recheck redirects, set timeouts and body limits, redact secrets, rate-limit, and bind signing to a validated request schema.
- Never infer on-chain verification from a local SDK result. Verify official deployment addresses and chain support at implementation time.
