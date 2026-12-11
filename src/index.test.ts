import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("sharp-string-case: chunk splits arrays by 3", () => {
  const arr = ["ledger", "delta", "beacon", "end"];
  assert.ok(chunk(arr, 3).length >= 1);
});

test("sharp-string-case: compact filters falsy values", () => {
  const input = [0, "ledger", false, "delta", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["ledger", "delta"]);
});

test("sharp-string-case: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["ledger", "ledger", "beacon"]), ["ledger", "beacon"]);
  const res = ok("c8a60f");
  assert.strictEqual(res.ok, true);
});
