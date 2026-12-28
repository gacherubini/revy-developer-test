import test from "node:test";
import assert from "node:assert/strict";
import { groupBy } from "../src/group-by.mjs";

test("groupBy collects the objects that share a key value", () => {
  const groups = groupBy([{ a: 1, id: "x" }, { a: 2, id: "y" }, { a: 1, id: "z" }], "a");
  assert.deepEqual(
    groups,
    new Map([
      [1, [{ a: 1, id: "x" }, { a: 1, id: "z" }]],
      [2, [{ a: 2, id: "y" }]],
    ]),
  );
});
