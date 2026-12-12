# Deployment preparation

The app is structured for a Next.js deployment on Vercel, but no deployment has been performed or verified.

1. Review current Primus SDK APIs and package versions before adding integrations.
2. Run the local build and type check in the intended Node.js environment.
3. Deploy the static/local-first MVP without adding secrets; no database is required.
4. If server credentials become necessary, add them only as protected server environment variables in the deployment platform. Never use a `NEXT_PUBLIC_` name for a secret.
5. Add authentication, authorization, host restrictions, rate limits, redaction, timeouts, and body limits before adding live request or signing endpoints.
6. Add a database only alongside authentication and documented migrations; don't persist secrets in workspace records.
7. Confirm the production domain, supported browser extension/wallet setup, official contracts and chains, and error handling in an actual supported test environment.

No GitHub publication, Vercel build, or live SDK operation is claimed by this repository.
