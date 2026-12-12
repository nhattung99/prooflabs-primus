# Primus research notes

Research snapshot: 2026-12-02. This community project is independent and has no endorsement claim.

## Sources inspected

- [Primus documentation](https://docs.primuslabs.xyz/) (accessible; identifies Primus as a zkTLS and FHE privacy/verification layer and links to the Primus Network and implementation scenarios).
- [Primus Developer Hub](https://dev.primuslabs.xyz/) (opened, but the browser research tool returned no readable page content; sign-in/configuration flows and current templates therefore were not independently inspected).
- [Enterprise SDK repository](https://github.com/primus-labs/zktls-js-sdk) (public repository and package/readme structure accessible; current package version and a complete current integration guide were not extractable from the inspected page).
- [Core SDK repository](https://github.com/primus-labs/zktls-core-sdk) (requested repository page accessible, but its file/API content was not fully exposed by the research browser).
- [Primus official skills repository](https://github.com/primus-labs/skills) and its [Core SDK skill](https://github.com/primus-labs/skills/tree/main/primus-zktls-core-sdk) (workflow facts below).
- [Primus DVC Intro](https://github.com/primus-labs/DVC-Intro) (describes DVC responsibilities and two-stage flow).
- [Primus zkTLS contracts](https://github.com/primus-labs/zktls-contracts) (documents contract interface and example consumer call).
- [Network SDK repository URL](https://github.com/primus-labs/network-js-sdk) returned inaccessible in the research tool. The official skills repo lists `@primuslabs/network-js-sdk` and a separate `@primuslabs/network-core-sdk`; don't conflate them.
- [Attestation verification repository](https://github.com/primus-labs/zktls-att-verification) page was opened, but content was not extractable. No API facts are inferred from it.

## Findings grounded in accessible Primus material

### Package metadata check (npm, 2026-12-02)

The npm registry returned `@primuslabs/zktls-core-sdk` latest `0.3.9` and `@primuslabs/zktls-js-sdk` latest `0.3.15`. These version facts come from package metadata, not a versioned documentation page. The Core SDK `0.3.9` published tarball contains its declarations and native source; its install script runs `node-gyp rebuild` on Windows x64. Installation was attempted and failed because Visual Studio C++ Build Tools are absent. Its README contains only basic install/test commands; the published root declarations refer to SDK types but do not ship a distinct `dist/index.d` file. Until the package is successfully installed and its declarations are checked against upstream source, the app deliberately has no Core SDK runtime adapter.

### SDK families and versions

The official skills repository distinguishes (a) `@primuslabs/zktls-js-sdk`, a browser DApp integration for enterprise zkTLS, with test/front-end and production/backend signing patterns; (b) `@primuslabs/zktls-core-sdk`, for server-side Node.js; (c) `@primuslabs/network-js-sdk`, a decentralized network DApp flow requiring a wallet and gas to submit tasks; and (d) the separately named `@primuslabs/network-core-sdk` for backend network workflows. These are different integration surfaces. Current semver package versions were not visible in accessible primary sources, so this app intentionally reports versions as unverified and pins no Primus dependency.

### Enterprise zkTLS

The official skills index describes a browser DApp flow using the Enterprise SDK. Test mode may sign in the frontend; production mode uses backend signing. The extension-core SDK README independently shows `PrimusExtCoreTLS` with `init`, `generateRequestParams`, `setAttMode`, `toJsonString`, `sign`, `startAttestation`, and `verifyAttestation`; this is the extension-core package, not a license to transfer methods to another SDK. This app does not implement either SDK adapter.

### Core SDK

The official Core SDK skill documents `PrimusCoreTLS`, `init(appId, appSecret, mode?)`, `generateRequestParams()`, `startAttestation()`, and `verifyAttestation(attestation)`. It describes request/response shapes `AttNetworkRequest` and `AttNetworkResponseResolve`, optional settings including `attMode`, `attConditions`, `additionParams`, `sslCipher`, `noProxy`, and `requestInterval`, and local verification returning a boolean. It notes that local verification compares against a built-in Primus attestor address constant. Never move the `appSecret` into a browser bundle.

### Network SDK

The official skills index says the Network DApp uses `@primuslabs/network-js-sdk`, a compatible wallet and gas for on-chain task submission, and a template. Its separate backend skill names `@primuslabs/network-core-sdk` and describes server-side flows. Because the requested Network SDK repository was inaccessible and the Developer Hub rendered no readable content, current method names, exact template formats, chains, and versions are intentionally omitted.

### ProxyTLS, MPCTLS, verification, and DVC

The Core SDK skill identifies `proxytls` and `mpctls` as algorithm modes and recommends a documented ProxyTLS default for its own examples. This is not a claim that modes are interchangeable across packages. The same skill distinguishes local `verifyAttestation()` from contract verification through `IPrimusZKTLS.verifyAttestation(attestation)`. The DVC Intro describes a DApp using Network SDK to submit a network task and receive attestation data, then a separate TEE + zkVM verification program checks signature/source/response and a business Rust program performs application logic; a proof is returned by that external proving workflow. This app offers only an educational explanation, not a DVC runtime.

## Unverified / unavailable

Current npm versions, complete current Enterprise and Network API references, Developer Hub setup details, current template catalog/IDs, and deployed verifier addresses were not verified. No API keys, methods, network IDs, template IDs, or production claims are invented here. Recheck upstream documentation and package metadata before using any live integration.
