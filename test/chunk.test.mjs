import test from "node:test";
import assert from "node:assert/strict";
import { chunk } from "../src/chunk.mjs";

test("chunk splits a list into pieces of the given size", () => {
  assert.deepEqual(chunk([1, 2, 3], 2), [[1, 2], [3]]);
  assert.deepEqual(chunk([], 2), []);
});

test("chunk rejects a size below 1", () => {
  for (const size of [0, -1, 0.5, NaN]) assert.throws(() => chunk([1, 2, 3], size), { name: "RangeError", message: /size/ });
});
