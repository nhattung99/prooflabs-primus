# Workflow reference

## Enterprise zkTLS

The official Primus skills index describes a browser DApp integration using `@primuslabs/zktls-js-sdk`, with a test path and production backend-signing path. Use the extension and project setup requirements in the current upstream guide. This lab does not call the package; the extension-core sample API must not be transplanted into the Enterprise SDK.

## Primus Core SDK

The official Core SDK skill's documented sequence is: initialize `PrimusCoreTLS` with `appId` and `appSecret`; construct request and response-resolution descriptions; call `generateRequestParams()`; optionally set documented request/mode/condition options; call `startAttestation()`; optionally check the result with local `verifyAttestation()`. Keep secrets server-side. `proxytls` and `mpctls` are algorithm choices, not different SDK identities.

## Network DApp SDK

Primus materials describe a DApp submitting a task to Primus Network, receiving task information/attestors, then coordinating attestation and receiving attestation/signature/metadata. The official skills index states that this DApp integration needs a wallet and gas for on-chain task submission. Exact current API and template details remain unverified here.

## On-chain verification

The contracts repository documents `IPrimusZKTLS.verifyAttestation(attestation)` as a contract call example. A read-only call and a submitted transaction are distinct actions. A consumer must use a verified deployed address, ABI, supported chain, and wallet policy. This MVP has no chain selector, wallet connection, contract address, ABI, or transaction UI.

## DVC (educational only)

The official [DVC-Intro](https://github.com/primus-labs/DVC-Intro) describes two stages:

```mermaid
sequenceDiagram
  participant D as DApp / Network SDK
  participant N as Primus Network
  participant V as zkTLS verification program (TEE + zkVM)
  participant B as Business Rust program
  D->>N: Submit task and perform zkTLS
  N-->>D: Attestation, signature, metadata
  D->>D: Extract plaintext locally via SDK
  D->>B: Attestation plus plaintext response
  B->>V: Check signature, source and response
  V-->>B: Valid or failed
  B->>B: Extract fields and execute business logic
  B-->>D: zkVM proof when supported by that runtime
```

The TEE/zkVM verification and business program are an external runtime. The diagram is explanatory only; ProofLab does not execute a zkVM or create a DVC proof.
