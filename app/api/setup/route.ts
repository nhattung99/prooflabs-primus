import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
export const runtime = "nodejs";
export async function GET() {
  const sdkPackage = path.join(process.cwd(), "node_modules", "@primuslabs", "zktls-core-sdk", "package.json");
  let sdkVersion: string | null = null;
  if (existsSync(sdkPackage)) {
    try { sdkVersion = JSON.parse(readFileSync(sdkPackage, "utf8")).version || null; } catch { sdkVersion = null; }
  }
  return Response.json({ sdkInstalled: Boolean(sdkVersion), sdkVersion, appIdConfigured: Boolean(process.env.PRIMUS_APP_ID), appSecretConfigured: Boolean(process.env.PRIMUS_APP_SECRET), chainId: Number(process.env.PRIMUS_CHAIN_ID || 84532), rpcConfigured: Boolean(process.env.PRIMUS_RPC_URL), walletConnectorImplemented: true, nativeBuildToolsRequired: process.platform === "win32" });
}
