import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

for (const file of readdirSync("src")) test(`src/${file} shows how to use it`, () => {
  assert.match(readFileSync(`src/${file}`, "utf8"), /^\/\/ Example: /m, `src/${file} needs a comment line that starts with "// Example: "`);
});
