import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// text.mjs is from before the rule.
for (const file of readdirSync("src").filter((f) => f !== "text.mjs")) test(`src/${file} says since when it exists`, () => {
  assert.match(readFileSync(`src/${file}`, "utf8"), /^\/\/ Since: \d+\.\d+$/m, `src/${file} needs a comment line "// Since: <version>", with the major and minor version of package.json`);
});
test("there are files to check", () => assert.ok(readdirSync("src").length));
