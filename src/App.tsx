import { useEffect, useState } from "react";
import "./App.css";
import { AppliancePlanner } from "./components/AppliancePlanner";
import { BillCard } from "./components/BillCard";
import { BillCurve } from "./components/BillCurve";
import { ThemeToggle } from "./components/ThemeToggle";
import { ThresholdNote } from "./components/ThresholdNote";
import { UnitsInput } from "./components/UnitsInput";
import { calculateBill, thresholdAdvice } from "./lib/bill";
import { TARIFF } from "./lib/tariff";
import { loadStoredUnits, pickInitialUnits, saveUnits, withUnits } from "./lib/urlState";

const effective = new Date(TARIFF.effectiveFrom).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default function App() {
  const [units, setUnits] = useState(() =>
    pickInitialUnits(window.location.search, loadStoredUnits()),
  );

  useEffect(() => {
    const url = `${window.location.pathname}${withUnits(window.location.search, units)}${window.location.hash}`;
    window.history.replaceState(null, "", url);
    saveUnits(units);
  }, [units]);

  const bill = calculateBill(units);
  const advice = thresholdAdvice(units);

  return (
    <div className="page">
      <header className="top">
        <a className="brand" href="/">
          <span className="brand__mark" aria-hidden="true" />
          UnitWise
        </a>
        <div className="top__right">
          <span className="top__tariff">PUCSL domestic tariff · from {effective}</span>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__intro reveal">
            <h1>
              Know your electricity bill <span className="serif">before</span> it arrives.
            </h1>
            <p className="hero__lede">
              Enter this month's units and see exactly how each block is charged, plus how close you
              are to the next price jump.
            </p>
            <UnitsInput units={units} onChange={setUnits} />
            <ThresholdNote advice={advice} />
          </div>

          <div className="reveal" style={{ animationDelay: "90ms" }}>
            <BillCard bill={bill} />
          </div>
        </section>

        <section className="reveal" style={{ animationDelay: "130ms" }}>
          <AppliancePlanner onTotal={setUnits} />
        </section>

        <section className="reveal" style={{ animationDelay: "170ms" }}>
          <BillCurve units={units} />
        </section>
      </main>

      <footer className="foot">
        <p>
          Estimate only, based on the {TARIFF.source}. Your actual bill may include taxes or
          adjustments.
        </p>
        <p>
          Built by <a href="https://github.com/VethumPerera">Vethum Perera</a>
        </p>
      </footer>
    </div>
  );
}
