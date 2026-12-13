type Props = {
  units: number;
  onChange: (units: number) => void;
};

const PRESETS = [
  { label: "Small flat", units: 55 },
  { label: "Family home", units: 140 },
  { label: "With AC", units: 260 },
];

const MAX = 400;

export function UnitsInput({ units, onChange }: Props) {
  const set = (value: number) => onChange(Math.min(9999, Math.max(0, Math.round(value || 0))));
  const fill = `${Math.min(100, (units / MAX) * 100)}%`;

  return (
    <div className="units">
      <label className="units__label" htmlFor="units">
        Units this month
      </label>

      <div className="units__field">
        <input
          id="units"
          className="units__number tabular"
          type="number"
          inputMode="numeric"
          min={0}
          value={units}
          onChange={(e) => set(Number(e.target.value))}
          style={{ width: `${Math.max(1, String(units).length) + 0.3}ch` }}
        />
        <span className="units__suffix">kWh</span>
      </div>

      <input
        className="units__range"
        type="range"
        min={0}
        max={MAX}
        value={Math.min(units, MAX)}
        onChange={(e) => set(Number(e.target.value))}
        style={{ ["--fill" as string]: fill }}
        aria-label="Units slider"
      />
      <div className="units__scale tabular" aria-hidden="true">
        <span>0</span>
        <span>60</span>
        <span>180</span>
        <span>{MAX}</span>
      </div>

      <div className="units__presets">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="chip"
            data-active={units === p.units}
            onClick={() => set(p.units)}
          >
            {p.label} <span className="tabular">{p.units}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
