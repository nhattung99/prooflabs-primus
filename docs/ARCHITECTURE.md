# Architecture

Primus ProofLab is a local-first Next.js App Router application. The dashboard and guide pages are rendered as a shared responsive shell; lightweight client interactions handle template filtering/copy, JSON inspection, downloads, and local demo metadata. History in browser localStorage contains labels and timestamps only.

No Primus package, database, authentication, remote request proxy, or signing API is installed. A wagmi injected wallet connector supports Base Sepolia and Ethereum Sepolia for future on-chain actions; it is not involved in Core SDK attestation generation. Demo actions save request configuration and per-step demo outcomes only. The inspector parses user-provided JSON for display only and does not assert signature validity.

Future SDK integrations belong in distinct server or browser adapters according to their upstream requirements. A browser adapter must never receive `appSecret`; server adapters must validate bounded inputs, restrict destinations, and return redacted structured errors. Database persistence should wait for authentication and access controls.
