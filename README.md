# Primus ProofLab

**Explore. Build. Verify.** An independent community developer laboratory for Primus zkTLS. Not affiliated with or endorsed by Primus Labs.

## Current status

This is a local-first educational MVP. It includes the dashboard and all requested routes, searchable/copyable templates, local research-file views, saved settings, demo workflow steps, run details, and a JSON inspector. Demo walkthroughs validate configuration shape and save redacted configuration plus honest step outcomes. They do not call an SDK, contact an API, produce an attestation, or claim verification. An injected EVM wallet can connect and switch between Base Sepolia and Ethereum Sepolia; no transaction is submitted.

Enterprise, Core, and Network SDKs are described separately. Live mode stays unavailable. `@primuslabs/zktls-core-sdk@0.3.9` was checked against its published package; its Windows install script failed because this machine lacks Visual Studio C++ Build Tools, and the package's declarations are incomplete. The live server adapter is therefore not implemented. Settings shows the current requirements. See `docs/SDK_COMPATIBILITY.md`.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. `npm run lint` runs the TypeScript compiler without emitting files; `npm test` runs Vitest; `npm run build` creates the production build.

## Routes

`/` overview · `/playground` workflow walkthrough · `/inspector` local JSON inspection · `/templates` source-linked examples · `/learning` lessons · `/history` local metadata · `/documentation` research links · `/settings` setup guidance.

## Security and data

Settings and history are browser localStorage, not an account or cloud backup. Demo history redacts sensitive-looking header values and URL query parameters. Don't paste secrets into the inspector. `.env.example` documents server-only credential names; `PRIMUS_APP_SECRET` must never use a `NEXT_PUBLIC_*` name. There is currently no database, signing endpoint, proxy endpoint, or authentication.

## Research and limitations

See [Primus research](docs/PRIMUS_RESEARCH.md), [SDK compatibility](docs/SDK_COMPATIBILITY.md), [workflow reference](docs/WORKFLOW_REFERENCE.md), [architecture](docs/ARCHITECTURE.md), [security](docs/SECURITY.md), [developer guide](docs/DEVELOPER_GUIDE.md), [deployment](docs/DEPLOYMENT.md), and [test report](docs/TEST_REPORT.md). npm package versions are listed with their sources and limitations in the compatibility research. Confirm them again before production integration. Developer Hub content and the requested Network SDK repository page were inaccessible to the research browser. DVC exploration is educational, with no zkVM execution.

## Deployment

The source is published at [github.com/nhattung99/prooflabs-primus](https://github.com/nhattung99/prooflabs-primus), and the production demo is deployed at [primus-prooflab.vercel.app](https://primus-prooflab.vercel.app). This is a local-first educational MVP: demo workflows do not execute Primus SDK calls, produce attestations, verify signatures, or submit transactions. See `docs/DEPLOYMENT.md` for deployment details and live-integration safeguards.
