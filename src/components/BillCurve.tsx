import { useMemo } from "react";
import { calculateBill } from "../lib/bill";
import { rs } from "../lib/format";

type Props = { units: number };

const W = 720;
const H = 280;
const PAD = { top: 20, right: 16, bottom: 32, left: 56 };
const CLIFFS = [60, 180];

export function BillCurve({ units }: Props) {
  const maxUnits = Math.max(300, Math.ceil((units + 20) / 50) * 50);

  const { path, maxTotal } = useMemo(() => {
    const points: [number, number][] = [];
    for (let u = 0; u <= maxUnits; u++) points.push([u, calculateBill(u).total]);
    const top = points[points.length - 1][1];
    return {
      maxTotal: top,
      path: points.map(([u, t], i) => `${i ? "L" : "M"}${x(u, maxUnits)},${y(t, top)}`).join(""),
    };
  }, [maxUnits]);

  const current = calculateBill(units).total;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round((maxTotal * f) / 1000) * 1000);

  return (
    <figure className="curve">
      <figcaption className="curve__caption">
        <h2>
          Where the bill <span className="serif">jumps</span>
        </h2>
        <p>
          Bills don't grow in a straight line. Cross 60 or 180 units and the whole month is charged
          on a higher scale.
        </p>
        <p className="curve__readout tabular">
          At <strong>{units} units</strong> you pay <strong>{rs(current)}</strong>
        </p>
      </figcaption>

      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Bill amount against monthly units">
        {yTicks.map((t) => (
          <g key={t}>
            <line className="curve__grid" x1={PAD.left} x2={W - PAD.right} y1={y(t, maxTotal)} y2={y(t, maxTotal)} />
            <text className="curve__tick" x={PAD.left - 10} y={y(t, maxTotal) + 4} textAnchor="end">
              {t === 0 ? "0" : `${t / 1000}k`}
            </text>
          </g>
        ))}

        {CLIFFS.filter((c) => c < maxUnits).map((c) => (
          <g key={c}>
            <line className="curve__cliff" x1={x(c, maxUnits)} x2={x(c, maxUnits)} y1={PAD.top} y2={H - PAD.bottom} />
            <text className="curve__cliff-label" x={x(c, maxUnits) + 6} y={PAD.top + 12}>
              {c} units
            </text>
          </g>
        ))}

        <path className="curve__line" d={path} />

        {[0, Math.round(maxUnits / 2), maxUnits].map((u) => (
          <text key={u} className="curve__tick" x={x(u, maxUnits)} y={H - 10} textAnchor="middle">
            {u}
          </text>
        ))}

        <g className="curve__marker" style={{ transform: `translate(${x(units, maxUnits)}px, ${y(current, maxTotal)}px)` }}>
          <circle r="11" className="curve__halo" />
          <circle r="5" className="curve__dot" />
        </g>
      </svg>
    </figure>
  );
}

function x(u: number, maxUnits: number) {
  return PAD.left + (u / maxUnits) * (W - PAD.left - PAD.right);
}

function y(total: number, maxTotal: number) {
  return H - PAD.bottom - (total / maxTotal) * (H - PAD.top - PAD.bottom);
}
