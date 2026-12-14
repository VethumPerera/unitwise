import { calculateBill } from "./bill";

export type Appliance = {
  id: string;
  name: string;
  /** Power rating in watts. */
  watts: number;
  hoursPerDay: number;
  daysPerMonth: number;
};

export type RankedAppliance = {
  id: string;
  name: string;
  /** Monthly energy use in kWh. */
  units: number;
  /** Bill saving per month if this appliance were switched off. */
  saving: number;
};

const finite = (value: number) => (Number.isFinite(value) ? value : 0);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, finite(value)));

/** Monthly energy use in kWh: watts × hours per day × days ÷ 1000. */
export function applianceUnits(appliance: Appliance): number {
  const watts = clamp(appliance.watts, 0, 20000);
  const hours = clamp(appliance.hoursPerDay, 0, 24);
  const days = clamp(appliance.daysPerMonth, 0, 31);
  return (watts * hours * days) / 1000;
}

/** Whole-unit monthly total for the bill calculator. */
export function totalUnits(list: Appliance[]): number {
  return Math.round(list.reduce((sum, appliance) => sum + applianceUnits(appliance), 0));
}

/** Appliances sorted by how much switching each one off would save on the bill. */
export function rankAppliances(list: Appliance[]): RankedAppliance[] {
  const total = totalUnits(list);
  const billNow = calculateBill(total).total;

  return list
    .map((appliance) => {
      const units = applianceUnits(appliance);
      const billWithout = calculateBill(Math.max(0, total - Math.round(units))).total;
      return {
        id: appliance.id,
        name: appliance.name.trim() || "Unnamed",
        units,
        saving: billNow - billWithout,
      };
    })
    .sort((a, b) => b.saving - a.saving || b.units - a.units);
}
