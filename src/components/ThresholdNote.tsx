import type { Advice } from "../lib/bill";
import { rs } from "../lib/format";

type Props = { advice: Advice | null };

export function ThresholdNote({ advice }: Props) {
  if (!advice) {
    return (
      <p className="note" data-kind="calm">
        No tariff cliff within 10 units of you. You're in a steady spot.
      </p>
    );
  }

  if (advice.kind === "near") {
    return (
      <p className="note" data-kind="near">
        <strong>{advice.unitsLeft === 0 ? "You're right at" : `${advice.unitsLeft} units under`} {advice.threshold}.</strong>{" "}
        Going just past it adds <span className="tabular">{rs(advice.jump)}</span> to your bill.
      </p>
    );
  }

  return (
    <p className="note" data-kind="over">
      <strong>
        {advice.unitsOver} {advice.unitsOver === 1 ? "unit" : "units"} over {advice.threshold}.
      </strong>{" "}
      Cutting back to {advice.threshold} would save <span className="tabular">{rs(advice.saving)}</span>.
    </p>
  );
}
