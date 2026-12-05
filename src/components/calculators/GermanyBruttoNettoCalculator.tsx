"use client";

import { useMemo, useState } from "react";
import CalculatorCard from "@/components/CalculatorCard";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";
import { getCountryBySlug } from "@/data/countries";
import { GERMAN_STATES } from "@/data/locale-routes";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";

const money = (value: number) => formatLocaleMoney(value, "de", "EUR");
const germany = getCountryBySlug("germany")!;

export default function GermanyBruttoNettoCalculator() {
  const [monthly, setMonthly] = useState("4000");
  const [state, setState] = useState("NW");
  const [church, setChurch] = useState(false);
  const [childless, setChildless] = useState(true);

  useQueryDefaults((params) => {
    const shared = finiteNumber(params.get("brutto"));
    if (shared !== null && shared >= 0) setMonthly(String(shared));
    const land = params.get("land");
    if (land && GERMAN_STATES.some((item) => item.code === land)) setState(land);
    if (params.get("kirche") === "1") setChurch(true);
    if (params.get("kinderlos") === "0") setChildless(false);
  });

  const monthlyGross = Number.parseFloat(monthly);
  const valid = Number.isFinite(monthlyGross) && monthlyGross >= 0;
  const land = GERMAN_STATES.find((item) => item.code === state) ?? GERMAN_STATES[9];
  const churchRate = church ? land.churchTaxRate : 0;

  const result = useMemo(() => {
    if (!valid) return null;
    const annual = calculateSalaryBreakdown(germany, monthlyGross * 12, {
      germanyChurchTaxRate: churchRate,
      germanyChildless: childless,
    });
    return { annual, monthlyGross };
  }, [valid, monthlyGross, churchRate, childless]);

  useShareQuery(
    buildQuery({
      brutto: valid ? monthlyGross : "",
      land: state,
      kirche: church ? "1" : "0",
      kinderlos: childless ? "1" : "0",
    })
  );

  return (
    <CalculatorCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="brutto" className="field-label">
            Bruttogehalt im Monat
          </label>
          <input
            id="brutto"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={monthly}
            onChange={(event) => setMonthly(event.target.value)}
            className="field-input"
            placeholder="4000"
          />
        </div>
        <div>
          <label htmlFor="bundesland" className="field-label">
            Bundesland
          </label>
          <select
            id="bundesland"
            value={state}
            onChange={(event) => setState(event.target.value)}
            className="field-input"
          >
            {GERMAN_STATES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.name} ({Math.round(item.churchTaxRate * 100)} % Kirchensteuer)
              </option>
            ))}
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={church}
            onChange={(event) => setChurch(event.target.checked)}
            className="accent-[#166534]"
          />
          Kirchensteuerpflichtig
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={childless}
            onChange={(event) => setChildless(event.target.checked)}
            className="accent-[#166534]"
          />
          Kinderlos (Zuschlag in der Pflegeversicherung)
        </label>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground">
          Bruttogehalt eingeben, um Lohnsteuer, Sozialabgaben und Netto zu sehen.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Nettogehalt im Monat"
            value={money(result.annual.net / 12)}
            note={`Im Jahr ${money(result.annual.net)}`}
            action={<CopyLink label="Link zum Ergebnis kopieren" />}
          />
          <ResultRows
            rows={[
              { label: "Brutto im Monat", value: money(result.monthlyGross) },
              {
                label: "Lohnsteuer (Jahresmodell / 12)",
                value: money(result.annual.incomeTax / 12),
                emphasis: true,
              },
              {
                label: "Sozialabgaben (KV/PV/RV/AV)",
                value: money(result.annual.socialSecurity / 12),
              },
              ...(result.annual.churchTax
                ? [
                    {
                      label: `Kirchensteuer (${Math.round(churchRate * 100)} %)`,
                      value: money(result.annual.churchTax / 12),
                    },
                  ]
                : []),
              { label: "Netto im Monat", value: money(result.annual.net / 12) },
              { label: "Brutto im Jahr", value: money(result.annual.gross) },
              { label: "Netto im Jahr", value: money(result.annual.net) },
            ]}
          />
          <ResultNote>
            Das Modell entspricht am ehesten Steuerklasse I. Die amtliche
            Lohnsteuer nach Steuerklasse II bis VI steht in diesem Rechner
            nicht. Solidaritätszuschlag ist nicht enthalten.
          </ResultNote>
        </ResultShell>
      )}
    </CalculatorCard>
  );
}
