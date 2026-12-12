# Test report

Status: local verification completed on 2026-12-02 with Node.js 24.14.0, Next.js 15.5.29, wagmi 3.7.12, and viem 2.58.8.

- `npm run lint` (TypeScript `tsc --noEmit`): passed.
- `npm test` (Vitest): 1 test file, 8 tests passed. Covers JSON field inspection, credential-field masking, nested header/URL redaction, settings fallback/persistence, and history migration/roundtrip.
- `npm run build` (Next.js production build): passed; all eight application paths were statically generated.

Coverage includes local persistence and redaction helpers. Before production use, add browser tests for demo progression, settings/default selection, template copy, history navigation/delete confirmation, wallet connect/switch/disconnect, SDK separation, prerequisite gates, server SSRF prevention, and responsive layouts. No real wallet or SDK integration test ran. Live SDK tests require native build tools and valid credentials.

The earlier baseline test report is superseded by the checks listed above.
