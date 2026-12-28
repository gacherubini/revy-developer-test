import test from "node:test";
import assert from "node:assert/strict";
import { repeatText } from "../src/repeat-text.mjs";

test("repeatText joins copies with a space", () => {
  assert.equal(repeatText("ab", 3), "ab ab ab");
  assert.equal(repeatText("ab", 1), "ab");
});

test("repeatText rejects times below 1 or not an integer", () => {
  for (const times of [0, -1, 2.5, NaN, "abc"]) {
    assert.throws(() => repeatText("ab", times), RangeError);
  }
});
