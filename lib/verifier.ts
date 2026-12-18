import { createPublicClient, http, isAddress, parseAbi, encodeFunctionData } from "viem";
import { baseSepolia, sepolia } from "viem/chains";

// Single-request IPrimusZKTLS tuple. Preserve the protocol spelling of reponseResolve.
const abi = parseAbi([
  "struct Request { string url; string header; string method; string body; }",
  "struct Resolve { string keyName; string parseType; string parsePath; }",
  "struct Attestor { address attestorAddr; string url; }",
  "struct Proof { address recipient; Request request; Resolve[] reponseResolve; string data; string attConditions; uint64 timestamp; string additionParams; Attestor[] attestors; bytes[] signatures; }",
  "function verifyAttestation(Proof proof) view"
]);
export function encodeProof(proof: unknown) {
  return encodeFunctionData({ abi, functionName: "verifyAttestation", args: [proof as never] });
}

export async function checkContract(proof: unknown) {
  const address = process.env.PRIMUS_VERIFIER_ADDRESS;
  const rpc = process.env.PRIMUS_RPC_URL;
  const chain = [baseSepolia, sepolia].find(c => c.id === Number(process.env.PRIMUS_CHAIN_ID));
  if (!address || !rpc) return "Skipped — configure verifier and RPC";
  if (!chain || !isAddress(address) || !rpc.startsWith("https://")) return "Invalid testnet settings";
  try {
    const client = createPublicClient({ chain, transport: http(rpc, { retryCount: 0, timeout: 5000 }) });
    if (await client.getChainId() !== chain.id) return "RPC chain mismatch";
    const code = await client.getCode({ address });
    if (!code || code === "0x") return "No verifier code";
    const data = encodeProof(proof);
    const result = await client.call({ to: address, data });
    if (result.data && BigInt(result.data) !== BigInt(1)) return "Unexpected verifier response";
    return chain.name + " eth_call completed without revert at " + address + " (read only)";
  } catch {
    return "Verification inconclusive — contract reverted, incompatible proof or RPC error";
  }
}
