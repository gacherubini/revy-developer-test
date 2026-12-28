import test from "node:test";
import assert from "node:assert/strict";
import { unique } from "../src/unique.mjs";

test("unique drops repeats and keeps first-seen order", () => {
  assert.deepEqual(unique([2, 1, 2]), [2, 1]);
});
