# Developer guide

## Requirements and setup

Use Node.js 20.9+ and npm. This project uses Next.js App Router, React, TypeScript strict mode, plain CSS, Lucide icons, Vitest, wagmi, viem, and TanStack Query. It does not yet use shadcn/ui, Tailwind, Monaco/CodeMirror, Prisma/PostgreSQL, or Playwright. An injected EVM wallet can connect on Base Sepolia or Ethereum Sepolia. The connected account is not used to generate a Core SDK attestation.

```bash
cd primus-prooflab
npm install
npm run dev
```

Open `http://localhost:3000`. Available routes: `/`, `/playground`, `/inspector`, `/templates`, `/learning`, `/history`, `/documentation`, `/settings`.

## Demo mode and live mode

Playground demo walkthroughs validate configuration shape locally, walk through the steps, and save the request configuration and per-step outcomes as local history. They never make an HTTP request, invoke a Primus SDK, generate an attestation, or verify a signature. The interface links Live setup to a checklist for the verified Core SDK package, missing Windows native build tools, server credentials, and security work required before a real backend adapter can be enabled.

## Workspace data

Settings and experiment history use browser localStorage and are not synced. Do not save credentials in settings or paste secrets into the JSON inspector. A real attestation will be retained in history only after an actual live operation is implemented.

## Troubleshooting

- A route typo returns Next.js not-found behavior.
- Invalid pasted JSON is reported by the inspector; valid JSON still has no cryptographic verification status.
- If clipboard access is blocked, use the browser's secure context and permission settings.
- Official documentation or Developer Hub availability may vary; consult the source links and report inaccessible pages rather than guessing APIs.
