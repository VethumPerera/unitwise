import type { Bill } from "../lib/bill";
import { num, rs } from "../lib/format";

type Props = { bill: Bill };

export function BillCard({ bill }: Props) {
  const perUnit = bill.units > 0 ? bill.total / bill.units : 0;

  return (
    <section className="bill" aria-live="polite">
      <div className="bill__head">
        <span className="bill__eyebrow">Estimated bill</span>
        <span className="bill__tag">{bill.category.label}</span>
      </div>

      <p className="bill__total tabular">{rs(bill.total)}</p>
      <p className="bill__sub tabular">
        {bill.units > 0 ? `About ${rs(perUnit)} per unit on average` : "Enter your units to see the bill"}
      </p>

      <table className="bill__table">
        <thead>
          <tr>
            <th scope="col">Units</th>
            <th scope="col">Rate</th>
            <th scope="col">Cost</th>
          </tr>
        </thead>
        <tbody>
          {bill.lines.map((line) => (
            <tr key={line.from}>
              <td className="tabular">
                {line.from}–{line.to}
                <span className="bill__count"> · {num(line.units)}</span>
              </td>
              <td className="tabular">Rs {line.rate}</td>
              <td className="tabular">{rs(line.cost)}</td>
            </tr>
          ))}
          <tr className="bill__fixed">
            <td colSpan={2}>Fixed charge</td>
            <td className="tabular">{rs(bill.fixedCharge)}</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
