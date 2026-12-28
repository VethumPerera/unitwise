import { describe, expect, it } from "vitest";
import { applianceUnits, rankAppliances, totalUnits, type Appliance } from "./appliances";
import { calculateBill } from "./bill";

const kettle: Appliance = { id: "k", name: "Kettle", watts: 1000, hoursPerDay: 1, daysPerMonth: 30 };
const fan: Appliance = { id: "f", name: "Fan", watts: 75, hoursPerDay: 10, daysPerMonth: 30 };

describe("applianceUnits", () => {
  it("converts watts × hours × days into kWh", () => {
    expect(applianceUnits(kettle)).toBe(30);
  });

  it("caps hours at 24 per day", () => {
    expect(applianceUnits({ ...kettle, hoursPerDay: 99 })).toBe(720);
  });

  it("treats bad input as zero", () => {
    expect(applianceUnits({ ...kettle, watts: Number.NaN })).toBe(0);
    expect(applianceUnits({ ...kettle, daysPerMonth: -4 })).toBe(0);
  });
});

describe("totalUnits", () => {
  it("adds appliances and rounds to whole units", () => {
    expect(totalUnits([kettle, kettle])).toBe(60);
    expect(totalUnits([])).toBe(0);
  });
});

describe("rankAppliances", () => {
  it("saves the same as the bill difference when the only appliance is removed", () => {
    const [only] = rankAppliances([kettle]);
    expect(only.units).toBe(30);
    expect(only.saving).toBe(calculateBill(30).total - calculateBill(0).total);
    expect(only.saving).toBe(230);
  });

  it("ranks the appliance whose removal saves most first", () => {
    const ranked = rankAppliances([fan, kettle]);
    expect(ranked[0].name).toBe("Kettle");
    expect(ranked[0].saving).toBeGreaterThan(ranked[1].saving);
  });

  it("uses a fallback name for unnamed appliances", () => {
    expect(rankAppliances([{ ...kettle, name: "  " }])[0].name).toBe("Unnamed");
  });
});
