import test from "node:test";
import assert from "node:assert/strict";
import { truncate } from "../src/truncate.mjs";

test("truncate cuts long text and ends it with an ellipsis within max", () => {
  assert.equal(truncate("abcdef", 4), "abc…");
  assert.equal(truncate("abcdef", 1), "…");
});

test("truncate leaves text that fits unchanged", () => {
  assert.equal(truncate("abcd", 4), "abcd");
  assert.equal(truncate("", 4), "");
});

test("truncate never leaves half an emoji before the ellipsis", () => {
  assert.equal(truncate("ok 😀 fim", 5), "ok …");
  assert.equal(truncate("ok 😀 fim", 6), "ok 😀…");
});

test("truncate returns nothing when max leaves no room", () => {
  assert.equal(truncate("abcdef", 0), "");
});
