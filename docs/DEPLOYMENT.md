# Deployment preparation

The source is published at [github.com/nhattung99/prooflabs-primus](https://github.com/nhattung99/prooflabs-primus). The production demo is deployed at [primus-prooflab.vercel.app](https://primus-prooflab.vercel.app) from the `main` branch source revision. The deployment was verified READY. This deployment contains the local-first educational MVP; it does not run live Primus SDK flows.

1. Review current Primus SDK APIs and package versions before adding integrations.
2. Run the local build and type check in the intended Node.js environment.
3. Deploy the static/local-first MVP without adding secrets; no database is required.
4. If server credentials become necessary, add them only as protected server environment variables in the deployment platform. Never use a `NEXT_PUBLIC_` name for a secret.
5. Add authentication, authorization, host restrictions, rate limits, redaction, timeouts, and body limits before adding live request or signing endpoints.
6. Add a database only alongside authentication and documented migrations; don't persist secrets in workspace records.
7. Confirm the production domain, supported browser extension/wallet setup, official contracts and chains, and error handling in an actual supported test environment.

The Vercel project was initially deployed from the Vercel CLI. Confirm or enable the Git integration in Vercel project settings if automatic deployment on future GitHub pushes is required. No live SDK or transaction operation is claimed by this repository.
