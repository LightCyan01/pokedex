import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe.each([
  { input: "  hello  world  ", expected: ["hello", "world"] },
  { input: "darkrai kyogre", expected: ["darkrai", "kyogre"] },
  { input: "tentacool tentacruel", expected: ["tentacool", "tentacruel"] },
  { input: "", expected: [] },
  { input: "   ", expected: [] },
  { input: "PIKACHU", expected: ["pikachu"] },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "  Eevee\tUmbreon\nEspeon  ",
    expected: ["eevee", "umbreon", "espeon"],
  },
  { input: "Snorlax\t\tMewtwo", expected: ["snorlax", "mewtwo"] },
  { input: "  \n\t ", expected: [] },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});

describe("Cache", () => {
  test("add and get returns correct value", () => {
    const cache = new Cache(1000);
    cache.add("foo", "bar");
    expect(cache.get("foo")).toBe("bar");
    cache.stopReapLoop();
  });

  test("get returns undefined for missing key", () => {
    const cache = new Cache(1000);
    expect(cache.get("missing")).toBe(undefined);
    cache.stopReapLoop();
  });

  test("reap removes expired entries", async () => {
    const cache = new Cache(200);
    cache.add("foo", "bar");
    await new Promise((r) => setTimeout(r, 350));
    expect(cache.get("foo")).toBe(undefined);
    cache.stopReapLoop();
  });

  test("reap does not remove fresh entries", async () => {
    const cache = new Cache(500);
    cache.add("foo", "bar");
    await new Promise((r) => setTimeout(r, 200));
    expect(cache.get("foo")).toBe("bar");
    cache.stopReapLoop();
  });
});
