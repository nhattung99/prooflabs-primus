# SDK compatibility and adapter status

The package versions were checked in npm on 2026-12-02. The Primus Core SDK package was inspected from its published tarball, but it is not installed in this app because its Windows install lifecycle attempts a native `node-gyp rebuild` that failed without Visual Studio C++ Build Tools. Its README is only an install/test stub; the published declaration file exposes the signatures below, though its imported type declarations are incomplete in the tarball. No live adapter has been built or verified.

| Workflow | Package named by Primus material | Runtime / prerequisites | Documented operations available to this research | ProofLab status |
|---|---|---|---|---|
| Enterprise | `@primuslabs/zktls-js-sdk@0.3.15` (npm latest checked) | Browser DApp; Developer Hub project; extension workflow; production signing should be server-side | Official skills distinguish test/front-end signing and production/backend signing. This package is not installed. | Demo walkthrough only; no adapter |
| Core | `@primuslabs/zktls-core-sdk@0.3.9` (npm latest checked) | Node.js server; `appId`, `appSecret`; package install lifecycle builds a native addon on Windows x64 | Published declarations expose `PrimusCoreTLS.init(appId, appSecret?, modeOrOptions?)`, `generateRequestParams(request, responseResolves, userAddress?/options?)`, `sign`, `startAttestation(input, timeout?/options?)`, `verifyAttestation(attestation): boolean`, and `close`. The package README itself contains no workflow/API guidance. | Install blocked by missing Visual Studio C++ Build Tools; no live call |
| Network DApp | `@primuslabs/network-js-sdk` | Browser DApp; compatible wallet, gas for task submission, supported template | Task submission / network attestation flow in official skills and DVC Intro. Exact current version and method signatures not verified. | Demo walkthrough only; wallet connector now exists, but is not used by this workflow |
| Network backend | `@primuslabs/network-core-sdk` | Backend Node.js; exact credentials/runtime details need upstream confirmation | Official skills repository lists a separate backend skill with privacy ops, multiple URLs, mTLS, DVC. | Not exposed as a selectable live workflow; distinct from Network DApp SDK |

## Verification boundary

- Parsing attestation-shaped JSON is not cryptographic verification.
- Core SDK local verification is a package operation; the official skill says it returns a boolean and uses the SDK's built-in Primus attestor address constant.
- Contract verification is a different operation using the Primus verifier interface. Contract verification can revert; a local `true` result does not imply an on-chain transaction or verification.
- ProofLab does not implement either operation. It never emits a “verified” result.

## Adapter contract for future work

Before creating a Core SDK adapter, install the package successfully with supported Windows C++ tooling and type-check against the installed declarations. Resolve the incomplete declaration import against upstream source. Each adapter must declare its own config schema, runtime, request types, execution path, local verifier support, and prerequisite probe. Avoid a fake common execute method; expose package-specific capabilities through discriminated result types. Reject unknown package versions and unsupported environment combinations rather than falling back to fixtures.
