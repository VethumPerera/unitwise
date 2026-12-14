import { useState } from "react";
import "./AppliancePlanner.css";
import { rankAppliances, totalUnits, type Appliance } from "../lib/appliances";
import { num, rs } from "../lib/format";

type Props = {
  /** Called with the new monthly total whenever the appliance list changes. */
  onTotal: (units: number) => void;
};

function newAppliance(): Appliance {
  return { id: crypto.randomUUID(), name: "", watts: 0, hoursPerDay: 0, daysPerMonth: 30 };
}

export function AppliancePlanner({ onTotal }: Props) {
  const [list, setList] = useState<Appliance[]>([]);

  const commit = (next: Appliance[]) => {
    setList(next);
    onTotal(totalUnits(next));
  };

  const patch = (id: string, change: Partial<Appliance>) =>
    commit(list.map((a) => (a.id === id ? { ...a, ...change } : a)));

  const remove = (id: string) => commit(list.filter((a) => a.id !== id));

  const add = () => commit([...list, newAppliance()]);

  const total = totalUnits(list);
  const ranked = rankAppliances(list);
  const top = ranked[0];

  return (
    <div className="planner">
      <div className="planner__head">
        <h2>Appliance planner</h2>
        <p>Add what you run. The total fills the units above.</p>
      </div>

      {list.length > 0 && (
        <ul className="planner__list">
          {list.map((a) => (
            <li key={a.id} className="planner__row">
              <input
                className="planner__input"
                type="text"
                placeholder="Appliance"
                aria-label="Appliance name"
                value={a.name}
                onChange={(e) => patch(a.id, { name: e.target.value })}
              />
              <label className="planner__field">
                <input
                  className="planner__input tabular"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={20000}
                  aria-label="Power in watts"
                  value={a.watts || ""}
                  onChange={(e) => patch(a.id, { watts: Number(e.target.value) })}
                />
                <span className="planner__unit">W</span>
              </label>
              <label className="planner__field">
                <input
                  className="planner__input tabular"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={24}
                  aria-label="Hours per day"
                  value={a.hoursPerDay || ""}
                  onChange={(e) => patch(a.id, { hoursPerDay: Number(e.target.value) })}
                />
                <span className="planner__unit">h/day</span>
              </label>
              <label className="planner__field">
                <input
                  className="planner__input tabular"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={31}
                  aria-label="Days per month"
                  value={a.daysPerMonth || ""}
                  onChange={(e) => patch(a.id, { daysPerMonth: Number(e.target.value) })}
                />
                <span className="planner__unit">days</span>
              </label>
              <button type="button" className="planner__remove" onClick={() => remove(a.id)}>
                Remove<span className="visually-hidden"> {a.name || "appliance"}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <button type="button" className="chip planner__add" onClick={add}>
        + Add appliance
      </button>

      {list.length > 0 && (
        <div className="planner__result" aria-live="polite">
          <p className="tabular">
            Monthly use <strong>{num(total)} kWh</strong>
          </p>
          {top && (
            <p>
              <strong>{top.name}</strong> costs the most. Switching it off saves{" "}
              <span className="tabular">{rs(top.saving)}</span> a month.
            </p>
          )}
          <ol className="planner__rank">
            {ranked.map((r) => (
              <li key={r.id}>
                <span>{r.name}</span>
                <span className="tabular">
                  {num(Math.round(r.units))} kWh · saves{" "}
                  {rs(r.saving)}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
