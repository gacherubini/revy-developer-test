import test from "node:test";
import assert from "node:assert/strict";
import { escapeRegExp } from "../src/escape-regexp.mjs";

test("escapeRegExp makes special characters match only themselves", () => {
  assert.equal(new RegExp(escapeRegExp("a.b")).test("axb"), false);
  assert.equal(new RegExp(escapeRegExp("a.b")).test("a.b"), true);
});

test("escapeRegExp handles every special character", () => {
  const text = "\\^$.*+?()[]{}|/-";
  assert.equal(new RegExp(`^${escapeRegExp(text)}$`, "u").test(text), true);
  assert.equal(new RegExp(`^[${escapeRegExp("a-c")}]$`, "u").test("b"), false);
});
