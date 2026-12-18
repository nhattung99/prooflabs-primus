import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { it, expect, vi, afterEach } from "vitest";
import { encodeProof, checkContract } from "./verifier";
import { POST } from "../app/api/live/route";
import { PrimusCoreTLS } from "@primuslabs/zktls-core-sdk";

afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });
const proof = {
  recipient: "0x" + "12".repeat(20),
  request: {url:"https://example.org",header:"",method:"GET",body:""},
  reponseResolve: [{keyName:"x", parsePath:"$.x", parseType:"json"}],
  data:"{}",attConditions:"",timestamp:1,additionParams:"",
  attestors:[{attestorAddr:"0x"+"34".repeat(20),url:"https://primuslabs.xyz"}],signatures:["0x"+"11".repeat(64)+"1b"]
};
it("encodes a single request and rejects an unrelated signer", async () => {
  proof.signatures = [await privateKeyToAccount(generatePrivateKey()).signMessage({message:"test"})];
  expect(encodeProof(proof)).toMatch(/^0x[0-9a-f]+$/);
  expect(new PrimusCoreTLS().verifyAttestation(proof)).toBe(false);
});
it("skips an unconfigured contract",async()=>{
  vi.stubEnv("PRIMUS_VERIFIER_ADDRESS","");
  expect(await checkContract(proof)).toContain("Skipped");
});
it("rejects missing auth, custom bodies and missing credentials",async()=>{
  const token = "a".repeat(40);
  vi.stubEnv("PROOFLAB_TOKEN",token);
  vi.stubEnv("PRIMUS_APP_ID","");
  const request = (auth:string,body?:string,recipient=proof.recipient)=>POST(new Request("http://localhost/api/live",{method:"POST",headers:{"x-proof-recipient":recipient,authorization:"Bearer "+auth},body}));
  expect((await request("wrong")).status).toBe(401);
  expect((await request(token,"{}")).status).toBe(400);
  expect((await request(token,undefined,"")).status).toBe(400);
  expect((await request(token,undefined,"0x"+"00".repeat(20))).status).toBe(400);
  expect((await request(token)).status).toBe(503);
});
it("passes the selected recipient to Core and rejects a different signed recipient", async () => {
  const token = "b".repeat(40);
  vi.stubEnv("PROOFLAB_TOKEN", token);
  vi.stubEnv("PRIMUS_APP_ID","test");
  vi.stubEnv("PRIMUS_APP_SECRET","test");
  vi.stubEnv("PRIMUS_VERIFIER_ADDRESS","");
  const sdk = PrimusCoreTLS.prototype;
  vi.spyOn(sdk,"init").mockResolvedValue(true);
  vi.spyOn(sdk,"close").mockResolvedValue(undefined);
  const generate = vi.spyOn(sdk,"generateRequestParams");
  vi.spyOn(sdk,"startAttestation").mockResolvedValue(proof);
  vi.spyOn(sdk,"verifyAttestation").mockReturnValue(true);
  const send = (recipient:string) => POST(new Request("http://localhost/api/live", {
    method:"POST", headers:{authorization:"Bearer "+token,"x-proof-recipient":recipient}
  }));
  const now = vi.spyOn(Date,"now").mockReturnValue(1700000000000);
  expect((await send(proof.recipient)).status).toBe(200);
  expect(generate.mock.calls[0][2]).toBe(proof.recipient);
  expect((await send(proof.recipient)).status).toBe(429);
  now.mockReturnValue(1700000061000);
  expect((await send("0x"+"56".repeat(20))).status).toBe(422);
});

it.each(["", "   ", "x".repeat(31)+"  ", "x".repeat(32)])("reports the operator token boundary without exposing values",async value=>{
  vi.stubEnv("PROOFLAB_TOKEN",value);
  vi.stubEnv("PRIMUS_APP_ID","demo");
  vi.stubEnv("PRIMUS_APP_SECRET","secret-test-value");
  const {GET}=await import("../app/api/live/route");
  const result=await (await GET()).json();
  expect(result.configured).toBe(value.trim().length>=32);
  expect(JSON.stringify(result)).not.toContain("secret-test-value");
  if(value.trim())expect(JSON.stringify(result)).not.toContain(value.trim());
  const response=await POST(new Request("http://localhost/api/live",{method:"POST"}));
  expect(response.status).toBe(result.configured?401:503);
  if(!result.configured) expect((await response.json()).error).toBe(result.issues[0]);
});
