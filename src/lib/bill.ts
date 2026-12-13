import { TARIFF, type Category } from "./tariff";

export type BlockLine = {
  from: number;
  to: number;
  units: number;
  rate: number;
  cost: number;
};

export type Bill = {
  units: number;
  category: Category;
  lines: BlockLine[];
  energyCharge: number;
  fixedCharge: number;
  total: number;
};

export function pickCategory(units: number): Category {
  const found = TARIFF.categories.find(
    (c) => c.maxUnits === null || units <= c.maxUnits,
  );
  return found ?? TARIFF.categories[TARIFF.categories.length - 1];
}

export function calculateBill(rawUnits: number): Bill {
  const units = Math.max(0, Math.round(rawUnits));
  const category = pickCategory(units);

  const lines: BlockLine[] = [];
  let from = 0;
  for (const block of category.blocks) {
    if (units <= from) break;
    const to = block.upTo === null ? units : Math.min(units, block.upTo);
    const inBlock = to - from;
    if (inBlock > 0) {
      lines.push({ from: from + 1, to, units: inBlock, rate: block.rate, cost: inBlock * block.rate });
    }
    from = to;
  }

  const fixed = category.fixedCharges.find((f) => f.upTo === null || units <= f.upTo);
  const fixedCharge = units === 0 ? 0 : (fixed?.amount ?? 0);
  const energyCharge = lines.reduce((sum, l) => sum + l.cost, 0);

  return { units, category, lines, energyCharge, fixedCharge, total: energyCharge + fixedCharge };
}

/** Extra cost of adding `extraUnits` on top of `baseUnits`. Shows the jump when you cross a block. */
export function marginalCost(baseUnits: number, extraUnits: number): number {
  return calculateBill(baseUnits + extraUnits).total - calculateBill(baseUnits).total;
}

/** Next usage threshold where the bill structure gets more expensive, if any. */
export function nextThreshold(units: number): number | null {
  const limits = [30, 60, 90, 120, 180];
  return limits.find((l) => units <= l) ?? null;
}
