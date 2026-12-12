import { beforeEach, describe, expect, it } from "vitest";
import { inspectFieldNames, redactSensitiveJson, redactUrl } from "./inspection";
import { defaults, HISTORY_KEY, LIFECYCLE_STEPS, loadHistory, loadSettings, RunRecord, saveHistory, saveSettings, SETTINGS_KEY } from "./workspace";

describe("inspectFieldNames", () => {
  it("returns field names without exposing values", () => {
    expect(inspectFieldNames('{"account":{"level":2}}')).toEqual({ valid: true, fields: ["account"] });
  });
  it("masks credential-like field names", () => {
    expect(inspectFieldNames('{"appSecret":"hidden","Authorization":"Bearer hidden","status":"ok"}').fields)
      .toEqual(["[REDACTED FIELD]", "[REDACTED FIELD]", "status"]);
  });
  it("redacts nested credential values before local history persistence", () => {
    expect(JSON.parse(redactSensitiveJson('{"Authorization":"Bearer secret","Accept":"application/json","nested":{"apiKey":"abc","visible":2}}')))
      .toEqual({ Authorization:"[REDACTED]", Accept:"application/json", nested:{apiKey:"[REDACTED]",visible:2} });
  });
  it("redacts sensitive URL query parameters in saved metadata", () => {
    expect(redactUrl("https://example.test/data?account=1&api_key=private")).toBe("https://example.test/data?account=1&api_key=%5BREDACTED%5D");
  });
  it("rejects malformed JSON and ignores non-object roots", () => {
    expect(inspectFieldNames("{")).toEqual({ valid: false, fields: [] });
    expect(inspectFieldNames("[1,2]")).toEqual({ valid: true, fields: [] });
  });
});

describe("local workspace persistence", () => {
  const store = new Map<string, string>();
  beforeEach(() => { store.clear(); Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>store.set(key,value),removeItem:(key:string)=>store.delete(key)}}); });
  it("falls back safely for corrupted settings and validates stored workflow", () => {
    store.set(SETTINGS_KEY, "{");
    expect(loadSettings()).toEqual(defaults);
    store.set(SETTINGS_KEY, JSON.stringify({ projectName: "", defaultWorkflow: "pretend", chainId: 1 }));
    expect(loadSettings()).toEqual(defaults);
  });
  it("persists project settings and reads legacy string history", () => {
    saveSettings({ ...defaults, projectName: "Personal", defaultWorkflow: "network" });
    expect(loadSettings().projectName).toBe("Personal");
    expect(loadSettings().defaultWorkflow).toBe("network");
    store.set("prooflab-history", JSON.stringify(["Old run · Yesterday"]));
    expect(loadHistory()[0]).toMatchObject({ title: "Old run", mode: "Demo" });
  });
  it("migrates legacy structured runs without inventing a successful result", () => {
    const run = { id:"run-1", title:"Core demo", workflow:"core" as const, mode:"Demo" as const, createdAt:new Date(0).toISOString(), config:{url:"https://example.com",method:"GET",responseField:"x",parsePath:"$.x",headers:"{}"}, output:"Demo only", steps:[] } as unknown as RunRecord;
    saveHistory([run]);
    expect(store.get(HISTORY_KEY)).toContain("run-1");
    const [loaded] = loadHistory();
    expect(loaded).toMatchObject({ id:"run-1", status:"unknown" });
    expect(loaded.steps).toHaveLength(LIFECYCLE_STEPS.length);
    expect(loaded.steps.every(step=>step.status==="unavailable")).toBe(true);
  });
  it("keeps failed runs failed and fills the remaining lifecycle as skipped", () => {
    const run = { id:"run-2", title:"Invalid URL", workflow:"network" as const, mode:"Demo" as const, createdAt:new Date(0).toISOString(), config:{url:"not-a-url",method:"GET",responseField:"x",parsePath:"$.x",headers:"{}"}, output:"Invalid URL", steps:[{name:LIFECYCLE_STEPS[0],status:"failed" as const,log:"Request URL must be a valid HTTP(S) URL."}] } as unknown as RunRecord;
    saveHistory([run]);
    const [loaded] = loadHistory();
    expect(loaded.status).toBe("failed");
    expect(loaded.steps).toHaveLength(LIFECYCLE_STEPS.length);
    expect(loaded.steps.slice(1).every(step=>step.status==="skipped")).toBe(true);
  });
});
