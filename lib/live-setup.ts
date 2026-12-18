import { existsSync } from "node:fs";

export function operatorIssue() {
  const token = process.env.PROOFLAB_TOKEN?.trim();
  if (!token) return "PROOFLAB_TOKEN is missing or empty in this deployment.";
  if (token.length < 32) return "PROOFLAB_TOKEN must contain at least 32 characters after trimming whitespace.";
  return null;
}

export function liveSetup() {
  const issues: string[] = [];
  const tokenError = operatorIssue();
  if (tokenError) issues.push(tokenError);
  if (!process.env.PRIMUS_APP_ID?.trim()) issues.push("PRIMUS_APP_ID is missing or empty.");
  if (!process.env.PRIMUS_APP_SECRET?.trim()) issues.push("PRIMUS_APP_SECRET is missing or empty.");
  const dir = "node_modules/@primuslabs/zktls-core-sdk/dist/algorithm/";
  if (!["client_plugin.wasm","client_plugin.js","client_plugin.worker.js","process_worker.js"].every(file=>existsSync(dir+file)))
    issues.push("Core SDK runtime files are missing. Rebuild with WASM and worker files.");
  return {configured:issues.length===0, issues};
}
