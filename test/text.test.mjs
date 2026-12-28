import test from "node:test";
import assert from "node:assert/strict";
import { capitalize } from "../src/text.mjs";

test("capitalize raises only the first letter", () => {
  assert.equal(capitalize("hello world"), "Hello world");
  assert.equal(capitalize(""), "");
});
