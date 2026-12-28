import test from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.mjs";

test("slugify lowercases, strips accents and hyphenates the rest", () => {
  assert.equal(slugify("Olá, Mundo!"), "ola-mundo");
  assert.equal(slugify("  --Ação   & Reação 10--  "), "acao-reacao-10");
  assert.equal(slugify("Straße"), "straße");
  assert.equal(slugify("!!!"), "");
});
