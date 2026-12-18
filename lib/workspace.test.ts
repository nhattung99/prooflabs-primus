import { expect, it } from "vitest";
import { runLabel } from "./workspace";

it("distinguishes a completed walkthrough from live success",()=>{
  expect(runLabel({mode:"Demo",status:"success"})).toBe("DEMO COMPLETE");
  expect(runLabel({mode:"Live",status:"success"})).toBe("SUCCESS");
  expect(runLabel({mode:"Demo",status:"failed"})).toBe("FAILED");
  expect(runLabel({mode:"Demo",status:"unknown"})).toBe("UNKNOWN");
});
