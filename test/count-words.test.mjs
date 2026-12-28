import test from "node:test";
import assert from "node:assert/strict";
import { countWords } from "../src/count-words.mjs";

test("countWords splits on any whitespace", () => {
  assert.equal(countWords("hello world"), 2);
  assert.equal(countWords("  one\ttwo\n\nthree   four  "), 4);
});

test("countWords returns 0 for empty or blank text", () => {
  assert.equal(countWords(""), 0);
  assert.equal(countWords(" \t\n "), 0);
});

test("countWords throws TypeError for non-strings", () => {
  for (const value of [42, null, undefined, {}, ["a"]]) {
    assert.throws(() => countWords(value), TypeError);
  }
});
