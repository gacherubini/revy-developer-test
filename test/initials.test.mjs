import test from "node:test";
import assert from "node:assert/strict";
import { initials } from "../src/initials.mjs";

test("initials takes the first and last words, uppercased", () => {
  assert.equal(initials("ana maria silva"), "AS");
});

test("initials handles a single word, extra spaces and an empty name", () => {
  assert.equal(initials("ana"), "A");
  assert.equal(initials("  ana   silva "), "AS");
  assert.equal(initials(""), "");
});
