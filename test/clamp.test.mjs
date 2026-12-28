import test from "node:test";
import assert from "node:assert/strict";
import { clamp } from "../src/clamp.mjs";

test("clamp keeps the value between min and max", () => {
  assert.equal(clamp(9, 0, 5), 5);
  assert.equal(clamp(-3, 0, 5), 0);
  assert.equal(clamp(3, 0, 5), 3);
});

test("clamp rejects a min greater than max", () => {
  assert.throws(() => clamp(3, 5, 0), RangeError);
});
