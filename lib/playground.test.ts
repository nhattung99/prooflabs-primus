import {expect,it,vi} from "vitest";
import {removeEntry,responseError} from "./playground";
import type {RunRecord} from "./workspace";

it.each(["bad field!","", "1number","a b"])("rejects field %s",field=>{
  expect(responseError(field,"$.data")).toBeTruthy();
});
it.each(["data..[","$.data..x","$.items[","$[abc]",""])("rejects path %s",path=>{
  expect(responseError("amount",path)).toBeTruthy();
});
it.each(["$.data.amount","$.items[0].price","$[*].value","$['a-b']","$"])("accepts path %s",path=>{
  expect(responseError("bitcoin_usd",path)).toBe("");
});
it("deletes only the specified run and handles a missing id",()=>{
  const rows=[{id:"a"},{id:"b"}] as RunRecord[];
  const write=vi.fn();
  expect(removeEntry(rows,"a",write)).toEqual([rows[1]]);
  expect(write).toHaveBeenCalledWith([rows[1]]);
  expect(()=>removeEntry(rows,"missing",write)).toThrow();
  expect(write).toHaveBeenCalledTimes(1);
  expect(rows).toHaveLength(2);
});
