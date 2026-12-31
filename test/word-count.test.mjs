import test from "node:test";
import assert from "node:assert/strict";
import { wordCount } from "../src/word-count.mjs";

test("wordCount counts words separated by any whitespace", () => {
  assert.equal(wordCount("  um  dois "), 2);
  assert.equal(wordCount("um\tdois\ntrês"), 3);
});

test("wordCount returns 0 when there are no words", () => {
  assert.equal(wordCount(""), 0);
  assert.equal(wordCount(" \n\t "), 0);
});
