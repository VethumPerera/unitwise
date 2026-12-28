import { describe, expect, it } from "vitest";
import { calculateBill, marginalCost, nextThreshold, pickCategory, thresholdAdvice } from "./bill";

describe("pickCategory", () => {
  it("uses the low category up to 60 units", () => {
    expect(pickCategory(60).id).toBe("low");
  });
  it("switches to the mid category at 61 units", () => {
    expect(pickCategory(61).id).toBe("mid");
  });
  it("uses the high category above 180 units", () => {
    expect(pickCategory(181).id).toBe("high");
  });
});

describe("calculateBill", () => {
  it("returns zero for zero units", () => {
    expect(calculateBill(0).total).toBe(0);
  });

  it("charges 25 units in the first block", () => {
    const bill = calculateBill(25);
    expect(bill.energyCharge).toBe(125);
    expect(bill.fixedCharge).toBe(80);
  });

  it("splits 60 units across two blocks", () => {
    const bill = calculateBill(60);
    expect(bill.energyCharge).toBe(30 * 5 + 30 * 9);
    expect(bill.fixedCharge).toBe(210);
  });

  it("matches the published 61 and 90 unit examples", () => {
    expect(calculateBill(61).total).toBe(1260);
    expect(calculateBill(90).total).toBe(1840);
  });

  it("charges 150 units with the 121-180 fixed charge", () => {
    const bill = calculateBill(150);
    expect(bill.energyCharge).toBe(60 * 14 + 30 * 20 + 30 * 28 + 30 * 44);
    expect(bill.fixedCharge).toBe(1500);
    expect(bill.lines).toHaveLength(4);
  });

  it("adds the above-180 block", () => {
    const bill = calculateBill(200);
    expect(bill.lines.at(-1)).toMatchObject({ from: 181, to: 200, units: 20, rate: 100 });
    expect(bill.fixedCharge).toBe(2500);
  });

  it("rounds and clamps odd input", () => {
    expect(calculateBill(-5).units).toBe(0);
    expect(calculateBill(30.4).units).toBe(30);
  });
});

describe("helpers", () => {
  it("shows the jump when crossing 60 units", () => {
    expect(marginalCost(60, 1)).toBe(630);
  });
  it("finds the next threshold", () => {
    expect(nextThreshold(45)).toBe(60);
    expect(nextThreshold(200)).toBeNull();
  });
});

describe("thresholdAdvice", () => {
  it("warns when just under 60 units", () => {
    expect(thresholdAdvice(56)).toEqual({ kind: "near", threshold: 60, unitsLeft: 4, jump: 1260 - calculateBill(56).total });
  });
  it("shows the saving when just over 180 units", () => {
    const advice = thresholdAdvice(185);
    expect(advice).toMatchObject({ kind: "over", threshold: 180, unitsOver: 5 });
    expect(advice && advice.kind === "over" && advice.saving).toBe(calculateBill(185).total - calculateBill(180).total);
  });
  it("stays quiet far from any threshold", () => {
    expect(thresholdAdvice(45)).toBeNull();
    expect(thresholdAdvice(250)).toBeNull();
    expect(thresholdAdvice(0)).toBeNull();
  });
});
