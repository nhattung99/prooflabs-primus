# Primus ProofLab

**Explore. Build. Verify.** An independent community developer laboratory for Primus zkTLS. Not affiliated with or endorsed by Primus Labs.

## Current status

This is a local-first educational MVP. It includes the dashboard and all requested routes, searchable/copyable templates, local research-file views, saved settings, demo workflow steps, run details, and a JSON inspector. Demo walkthroughs validate configuration shape and save redacted configuration plus honest step outcomes. They do not call an SDK, contact an API, produce an attestation, or claim verification. An injected EVM wallet can connect and switch between Base Sepolia and Ethereum Sepolia; no transaction is submitted.

Playground → Live mode calls a fixed Coinbase BTC/USD request through Core SDK 0.3.9 (WASM). Set PRIMUS_APP_ID, PRIMUS_APP_SECRET and a random PROOFLAB_TOKEN (32+ characters) in .env.local and restart Next. Connect an injected EVM wallet in the header and enter only the operator token in the form. The server passes the public address to Primus and checks the signed recipient before returning the downloadable JSON. This selects a recipient without proving wallet ownership. The standalone CLI remains an unbound example. Each request can consume Primus quota. Enterprise and Network remain demos. No live proof has been validated in this workspace.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. `npm run lint` runs the TypeScript compiler without emitting files; `npm test` runs Vitest; `npm run build` creates the production build.

## Create a local sample attestation

The Primus Core SDK sample is a server-side CLI flow, kept out of the public Vercel API. Copy the variable names from `.env.example` into an ignored `.env.local` and fill them from your Primus Developer Hub project. Never commit or paste `PRIMUS_APP_SECRET`. Then run:

```bash
npm run attest:sample
```

This makes a real GET attestation for the public Bitcoin/USD value at Coinbase, sends the request through Primus algorithm nodes, and prints the returned attestation plus the SDK's local signature check. It does not submit a chain transaction. Do not add these credentials to Vercel until the live flow has authentication and rate limiting.

## Routes

`/` overview · `/playground` workflow walkthrough · `/inspector` local JSON inspection · `/templates` source-linked examples · `/learning` lessons · `/history` local metadata · `/documentation` research links · `/settings` setup guidance.

## Security and data

Settings and history are browser localStorage, not an account or cloud backup. Demo history redacts sensitive-looking header values and URL query parameters. Don't paste secrets into the inspector. `.env.example` documents server-only credential names; `PRIMUS_APP_SECRET` must never use a `NEXT_PUBLIC_*` name. There is no database or user account system. The private sample uses bearer authentication and a per-process cooldown.

## Research and limitations

See [Primus research](docs/PRIMUS_RESEARCH.md), [SDK compatibility](docs/SDK_COMPATIBILITY.md), [workflow reference](docs/WORKFLOW_REFERENCE.md), [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), [developer guide](docs/DEVELOPER_GUIDE.md), [deployment](docs/DEPLOYMENT.md), and [test report](docs/TEST_REPORT.md). npm package versions are listed with their sources and limitations in the compatibility research. Confirm them again before production integration. Developer Hub content and the requested Network SDK repository page were inaccessible to the research browser. DVC exploration is educational, with no zkVM execution.

## Deployment

The source is published at [github.com/nhattung99/prooflabs-primus](https://github.com/nhattung99/prooflabs-primus), and the production demo is deployed at [primus-prooflab.vercel.app](https://primus-prooflab.vercel.app). This is a local-first educational MVP: demo workflows do not execute Primus SDK calls, produce attestations, verify signatures, or submit transactions. See `docs/DEPLOYMENT.md` for deployment details and live-integration safeguards.

## Optional testnet check

Set PRIMUS_CHAIN_ID (84532 or 11155111), PRIMUS_RPC_URL (HTTPS), and PRIMUS_VERIFIER_ADDRESS only after confirming the deployed verifier and ABI with Primus. The single-request ABI is provisional. A read-only eth_call without revert is diagnostic only. An incompatible fallback can also return empty data. No transaction is submitted. Leave live credentials unset on public deployments pending end-to-end testing and shared rate limiting.
