import { describe, expect, it } from "vitest";
import { DEFAULT_UNITS, parseUnits, pickInitialUnits, withUnits } from "./urlState";

describe("parseUnits", () => {
  it("reads whole numbers", () => {
    expect(parseUnits("140")).toBe(140);
  });
  it("rounds decimals", () => {
    expect(parseUnits("99.6")).toBe(100);
  });
  it("rejects missing, empty and bad values", () => {
    expect(parseUnits(null)).toBeNull();
    expect(parseUnits("")).toBeNull();
    expect(parseUnits("abc")).toBeNull();
    expect(parseUnits("-5")).toBeNull();
  });
  it("caps very large values", () => {
    expect(parseUnits("1000000")).toBe(9999);
  });
});

describe("pickInitialUnits", () => {
  it("prefers the link over saved units", () => {
    expect(pickInitialUnits("?u=140", "90")).toBe(140);
  });
  it("uses saved units when the link has none", () => {
    expect(pickInitialUnits("", "90")).toBe(90);
  });
  it("ignores a bad link and falls back to saved units", () => {
    expect(pickInitialUnits("?u=oops", "90")).toBe(90);
  });
  it("uses the default when nothing is available", () => {
    expect(pickInitialUnits("", null)).toBe(DEFAULT_UNITS);
  });
});

describe("withUnits", () => {
  it("sets u on an empty query", () => {
    expect(withUnits("", 140)).toBe("?u=140");
  });
  it("replaces u and keeps other params", () => {
    expect(withUnits("?u=10&x=1", 140)).toBe("?u=140&x=1");
  });
});
