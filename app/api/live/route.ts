import { liveSetup, operatorIssue } from "../../../lib/live-setup";
import { isAddress, zeroAddress } from "viem";
import { timingSafeEqual } from "node:crypto";
import { PrimusCoreTLS } from "@primuslabs/zktls-core-sdk";
import { checkContract } from "../../../lib/verifier";

export const runtime = "nodejs";
export const maxDuration = 180;
let busy = false;
let nextRun = 0;

export async function GET() {
  return Response.json(liveSetup(), { headers: {"Cache-Control":"no-store"} });
}

export async function POST(req: Request) {
  const reply = (error: string, status: number) => Response.json({ error }, { status });
  const token = process.env.PROOFLAB_TOKEN?.trim();
  const issue = operatorIssue();
  if (issue) return reply(issue, 503);
  const provided = Buffer.from(req.headers.get("authorization") || "");
  const expected = Buffer.from("Bearer " + token);
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected))
    return reply("Invalid operator token.", 401);
  const reader = req.body?.getReader();
  const hasBody = reader && !(await reader.read()).done;
  if (hasBody) await reader.cancel();
  if (hasBody || req.headers.get("sec-fetch-site") === "cross-site")
    return reply("Only the fixed sample is supported.", 400);
  const recipient = req.headers.get("x-proof-recipient");
  if (!recipient || !isAddress(recipient) || recipient === zeroAddress)
    return reply("Connect a wallet to select a valid recipient.", 400);
  const id = process.env.PRIMUS_APP_ID?.trim(), secret = process.env.PRIMUS_APP_SECRET?.trim();
  const setup = liveSetup();
  if (!id || !secret || !setup.configured) return reply(setup.issues.join(" "), 503);
  if (busy || Date.now() < nextRun) return reply("Wait a minute before retrying.", 429);
  busy = true;
  nextRun = Date.now() + 60000;
  let client: PrimusCoreTLS | undefined;
  try {
    client = new PrimusCoreTLS();
    await client.init(id, secret, "wasm");
    const params = client.generateRequestParams({
      url: "https://api.coinbase.com/v2/prices/BTC-USD/spot",
      method: "GET", header: { Accept: "application/json" }, body: ""
    }, [{ keyName: "bitcoin_usd", parseType: "json", parsePath: "$.data.amount" }], recipient);
    params.setAttMode({ algorithmType: "proxytls", resultType: "plain" });
    const attestation = await client.startAttestation(params, 120000);
    if (!client.verifyAttestation(attestation)) return reply("Invalid SDK signature.", 422);
    if (attestation.recipient?.toLowerCase() !== recipient.toLowerCase())
      return reply("Signed recipient does not match the requested wallet.", 422);
    const contract = await checkContract(attestation);
    return Response.json({ signature: "Verified by Core SDK", contract, attestation },
      { headers: { "Cache-Control": "no-store" } });
  } catch {
    return reply("Primus request failed. Check credentials, SDK and connectivity.", 502);
  } finally {
    try { await client?.close(); } catch {} finally { busy = false; }
  }
}
