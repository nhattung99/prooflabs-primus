export type WorkflowId = "enterprise" | "core" | "network";
export type WorkspaceSettings = { projectName: string; defaultWorkflow: WorkflowId; appId: string; chainId: number };
export type RunStatus = "success" | "failed" | "unknown";
export type StepResult = { name: string; status: "success" | "failed" | "unavailable" | "skipped"; log: string };
export const LIFECYCLE_STEPS = [
  "Validate configuration",
  "Prepare request parameters",
  "SDK attestation generation",
  "Local signature verification",
  "Network task submission",
  "On-chain verification",
] as const;
export type RunRecord = {
  id: string; title: string; workflow: WorkflowId; mode: "Demo" | "Live"; status: RunStatus; createdAt: string;
  config: { url: string; method: string; responseField: string; parsePath: string; headers: string };
  output: string; steps: StepResult[]; attestation?: unknown; verification?: { status: string; details?: string }; txHash?: string; explorerUrl?: string;
};
export const SETTINGS_KEY = "prooflab-settings-v1";
export const HISTORY_KEY = "prooflab-history-v2";
export const PLAYGROUND_KEY = "prooflab-playground-v1";
export const INSPECTOR_KEY = "prooflab-inspector-v1";
const envChainId = Number(process.env.NEXT_PUBLIC_PRIMUS_CHAIN_ID || process.env.PRIMUS_CHAIN_ID);
export const defaults: WorkspaceSettings = { projectName: "My Primus project", defaultWorkflow: "core", appId: "", chainId: [84532, 11155111].includes(envChainId) ? envChainId : 84532 };
const workflows: WorkflowId[] = ["enterprise", "core", "network"];

export function loadSettings(): WorkspaceSettings {
  try {
    const value = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (!value || typeof value !== "object") return defaults;
    return {
      projectName: typeof value.projectName === "string" && value.projectName.trim() ? value.projectName.trim().slice(0, 60) : defaults.projectName,
      defaultWorkflow: workflows.includes(value.defaultWorkflow) ? value.defaultWorkflow : defaults.defaultWorkflow,
      appId: typeof value.appId === "string" ? value.appId.trim().slice(0, 200) : "",
      chainId: [84532, 11155111].includes(Number(value.chainId)) ? Number(value.chainId) : defaults.chainId,
    };
  } catch { return defaults; }
}
export function saveSettings(value: WorkspaceSettings) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(value)); }
function normalizeSteps(value: unknown): StepResult[] {
  const input = Array.isArray(value) ? value : [];
  const failedAt = input.findIndex((step) => step && typeof step === "object" && step.status === "failed");
  return LIFECYCLE_STEPS.map((name, index) => {
    const step = input.find((entry) => entry && typeof entry === "object" && entry.name === name) || input[index];
    if (step && typeof step === "object") {
      const status = ["success", "failed", "unavailable", "skipped"].includes(step.status) ? step.status : "unavailable";
      return { name, status, log: typeof step.log === "string" ? step.log : "No step detail was recorded." } as StepResult;
    }
    if (failedAt >= 0 && index > failedAt) return { name, status: "skipped", log: "Skipped because an earlier step failed." };
    return { name, status: "unavailable", log: input.length ? "This step was not recorded in this history entry." : "No step detail was recorded for this legacy entry." };
  });
}
export function loadHistory(): RunRecord[] {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || localStorage.getItem("prooflab-history") || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((item: unknown, index: number): RunRecord[] => {
      if (typeof item === "string") return [{ id: `legacy-${index}`, title: item.split(" · ")[0] || "Previous experiment", workflow: "core", mode: "Demo", status: "unknown", createdAt: item.split(" · ")[1] || new Date(0).toISOString(), config: { url: "", method: "GET", responseField: "", parsePath: "", headers: "{}" }, output: "Legacy history entry; no result details were recorded, so its status is unknown.", steps: normalizeSteps([]) }];
      if (!item || typeof item !== "object" || !("id" in item) || typeof item.id !== "string") return [];
      const record = item as Partial<RunRecord> & { steps?: unknown };
      const steps = normalizeSteps(record.steps);
      const status: RunStatus = record.status === "success" || record.status === "failed" || record.status === "unknown"
        ? record.status
        : steps.some((step) => step.status === "failed") ? "failed"
          : steps.some((step) => step.status === "success") ? "success" : "unknown";
      return [{ ...record, status, steps } as RunRecord];
    });
  } catch { return []; }
}
export function saveHistory(runs: RunRecord[]) { localStorage.setItem(HISTORY_KEY, JSON.stringify(runs.slice(0, 50))); }

export function runLabel(run: Pick<RunRecord, "mode" | "status">) {
  return run.mode === "Demo" && run.status === "success" ? "DEMO COMPLETE" : run.status.toUpperCase();
}
