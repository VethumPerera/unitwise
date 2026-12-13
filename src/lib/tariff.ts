// Sri Lanka domestic electricity tariff (PUCSL), effective 11 May 2026.
// Source: PUCSL "Decision on Electricity Tariffs - May 2026".
// When PUCSL revises the tariff, only this file needs to change.

export type Block = {
  /** Upper limit of the block in kWh. null = no upper limit. */
  upTo: number | null;
  /** Energy charge in LKR per kWh. */
  rate: number;
};

export type Category = {
  id: string;
  label: string;
  /** This category applies when monthly usage is at or below this. null = no limit. */
  maxUnits: number | null;
  blocks: Block[];
  /** Fixed charge per month, picked by the block the last unit falls in. */
  fixedCharges: { upTo: number | null; amount: number }[];
};

export const TARIFF = {
  name: "Domestic",
  effectiveFrom: "2026-05-11",
  source: "PUCSL Decision on Electricity Tariffs, May 2026",
  categories: [
    {
      id: "low",
      label: "0–60 units",
      maxUnits: 60,
      blocks: [
        { upTo: 30, rate: 5 },
        { upTo: 60, rate: 9 },
      ],
      fixedCharges: [
        { upTo: 30, amount: 80 },
        { upTo: 60, amount: 210 },
      ],
    },
    {
      id: "mid",
      label: "61–180 units",
      maxUnits: 180,
      blocks: [
        { upTo: 60, rate: 14 },
        { upTo: 90, rate: 20 },
        { upTo: 120, rate: 28 },
        { upTo: 180, rate: 44 },
      ],
      fixedCharges: [
        { upTo: 90, amount: 400 },
        { upTo: 120, amount: 1000 },
        { upTo: 180, amount: 1500 },
      ],
    },
    {
      id: "high",
      label: "Above 180 units",
      maxUnits: null,
      blocks: [
        { upTo: 60, rate: 14 },
        { upTo: 90, rate: 20 },
        { upTo: 120, rate: 28 },
        { upTo: 180, rate: 44 },
        { upTo: null, rate: 100 },
      ],
      fixedCharges: [{ upTo: null, amount: 2500 }],
    },
  ] satisfies Category[],
};
