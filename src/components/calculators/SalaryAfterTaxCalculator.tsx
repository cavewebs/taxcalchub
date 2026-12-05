"use client";

import { useMemo, useState } from "react";
import { countries } from "@/data/countries";
import { canadaProvinces } from "@/data/canada-provinces";
import { getStateTaxBySlug, usStateTaxes, type UsLocalOption } from "@/data/us-state-tax";
import type { GermanySteuerklasse } from "@/lib/germany-est";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { SPAIN_REGIONS, type SpainRegion } from "@/lib/spain-regions";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CalculatorCard from "@/components/CalculatorCard";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
  ResultTable,
} from "@/components/calc/Result";

interface SalaryAfterTaxCalculatorProps {
  defaultCountrySlug?: string;
  defaultStateSlug?: string;
}

export default function SalaryAfterTaxCalculator({
  defaultCountrySlug,
  defaultStateSlug,
}: SalaryAfterTaxCalculatorProps) {
  const initialCountry =
    countries.find((country) => country.slug === defaultCountrySlug) ?? countries[0];

  const [salary, setSalary] = useState("50000");
  const [selectedSlug, setSelectedSlug] = useState(initialCountry.slug);
  const [selectedProvince, setSelectedProvince] = useState("ON");
  const [selectedState, setSelectedState] = useState(defaultStateSlug ?? "");
  const [steuerklasse, setSteuerklasse] = useState<GermanySteuerklasse>("I");
  const [spainRegion, setSpainRegion] = useState<SpainRegion>("general");
  const [japanInhabitant, setJapanInhabitant] = useState(true);
  const [usLocal, setUsLocal] = useState<UsLocalOption>("none");

  const country = countries.find((item) => item.slug === selectedSlug) ?? countries[0];
  const isCanada = country.slug === "canada";
  const isUs = country.slug === "us";
  const isGermany = country.slug === "germany";
  const isSpain = country.slug === "spain";
  const isJapan = country.slug === "japan";
  const state = isUs && selectedState ? getStateTaxBySlug(selectedState) : undefined;
  const isNewYork = state?.slug === "new-york";

  // A shared link restores the inputs instead of dumping the visitor on the default.
  useQueryDefaults((params) => {
    const sharedSalary = finiteNumber(params.get("salary"));
    if (sharedSalary !== null && sharedSalary >= 0) setSalary(String(sharedSalary));

    if (!defaultCountrySlug) {
      const sharedCountry = params.get("country");
      if (sharedCountry && countries.some((item) => item.slug === sharedCountry)) {
        setSelectedSlug(sharedCountry);
      }
    }

    const sharedProvince = params.get("province");
    if (sharedProvince && canadaProvinces.some((item) => item.code === sharedProvince)) {
      setSelectedProvince(sharedProvince);
    }

    if (!defaultStateSlug) {
      const sharedState = params.get("state");
      if (sharedState && usStateTaxes.some((item) => item.slug === sharedState)) {
        setSelectedState(sharedState);
      }
    }
    const sk = params.get("sk");
    if (sk && ["I", "II", "III", "IV", "V", "VI"].includes(sk)) {
      setSteuerklasse(sk as GermanySteuerklasse);
    }
    const region = params.get("ccaa");
    if (region && SPAIN_REGIONS.some((item) => item.id === region)) {
      setSpainRegion(region as SpainRegion);
    }
    if (params.get("jumin") === "0") setJapanInhabitant(false);
    const local = params.get("local");
    if (local === "nyc" || local === "yonkers" || local === "none") setUsLocal(local);
  });

  const amount = Number.parseFloat(salary);
  const valid = Number.isFinite(amount) && amount >= 0;
  const result = useMemo(
    () =>
      valid
        ? calculateSalaryBreakdown(country, amount, {
            provinceCode: selectedProvince,
            stateCode: selectedState,
            germanySteuerklasse: steuerklasse,
            spainRegion,
            japanInhabitantTax: japanInhabitant,
            usLocal: isNewYork ? usLocal : undefined,
          })
        : null,
    [
      valid,
      amount,
      country,
      selectedProvince,
      selectedState,
      steuerklasse,
      spainRegion,
      japanInhabitant,
      usLocal,
      isNewYork,
    ]
  );

  useShareQuery(
    buildQuery({
      salary: valid ? Math.round(amount) : "",
      country: country.slug,
      ...(isCanada ? { province: selectedProvince } : {}),
      ...(isUs && selectedState ? { state: selectedState } : {}),
      ...(isGermany ? { sk: steuerklasse } : {}),
      ...(isSpain ? { ccaa: spainRegion } : {}),
      ...(isJapan ? { jumin: japanInhabitant ? "1" : "0" } : {}),
      ...(isNewYork && usLocal !== "none" ? { local: usLocal } : {}),
    })
  );

  const symbol = country.currencySymbol;
  const socialLabel =
    result?.socialSecurityLabel ?? country.socialSecurityLabel;

  return (
    <CalculatorCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={defaultCountrySlug ? "sm:col-span-2" : undefined}>
          <label htmlFor="salary" className="field-label">
            Annual salary ({country.currency})
          </label>
          <input
            id="salary"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            className="field-input"
            placeholder="50000"
          />
        </div>

        {!defaultCountrySlug && (
          <div>
            <label htmlFor="country" className="field-label">
              Country
            </label>
            <select
              id="country"
              value={selectedSlug}
              onChange={(event) => setSelectedSlug(event.target.value)}
              className="field-select"
            >
              {countries.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} ({item.currency})
                </option>
              ))}
            </select>
          </div>
        )}

        {isCanada && (
          <div className="sm:col-span-2">
            <label htmlFor="province" className="field-label">
              Province or territory
            </label>
            <select
              id="province"
              value={selectedProvince}
              onChange={(event) => setSelectedProvince(event.target.value)}
              className="field-select"
            >
              {canadaProvinces.map((province) => (
                <option key={province.code} value={province.code}>
                  {province.name}
                </option>
              ))}
            </select>
            <span className="field-hint">
              Federal and provincial income tax are calculated together.
            </span>
          </div>
        )}

        {isUs && (
          <div className="sm:col-span-2">
            <label htmlFor="state" className="field-label">
              State
            </label>
            <select
              id="state"
              value={selectedState}
              onChange={(event) => setSelectedState(event.target.value)}
              className="field-select"
            >
              <option value="">Federal only (choose a state)</option>
              {usStateTaxes.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                  {item.taxesWages ? "" : " (no wage tax)"}
                </option>
              ))}
            </select>
            <span className="field-hint">
              Adds state income tax. For New York you can add NYC or Yonkers below.
            </span>
          </div>
        )}

        {isNewYork && (
          <div className="sm:col-span-2">
            <label htmlFor="us-local" className="field-label">
              New York local tax
            </label>
            <select
              id="us-local"
              value={usLocal}
              onChange={(event) => setUsLocal(event.target.value as UsLocalOption)}
              className="field-select"
            >
              <option value="none">State tax only</option>
              <option value="nyc">New York City resident</option>
              <option value="yonkers">Yonkers resident (16.75% of state tax)</option>
            </select>
          </div>
        )}

        {isGermany && (
          <div className="sm:col-span-2">
            <label htmlFor="steuerklasse" className="field-label">
              Steuerklasse
            </label>
            <select
              id="steuerklasse"
              value={steuerklasse}
              onChange={(event) =>
                setSteuerklasse(event.target.value as GermanySteuerklasse)
              }
              className="field-select"
            >
              {(["I", "II", "III", "IV", "V", "VI"] as GermanySteuerklasse[]).map(
                (klasse) => (
                  <option key={klasse} value={klasse}>
                    Steuerklasse {klasse}
                    {klasse === "V" || klasse === "VI" ? " (approximation)" : ""}
                  </option>
                )
              )}
            </select>
            <span className="field-hint">
              I is the default single-earner class. V and VI omit the Grundfreibetrag
              without a spouse&apos;s income.
            </span>
          </div>
        )}

        {isSpain && (
          <div className="sm:col-span-2">
            <label htmlFor="ccaa" className="field-label">
              Autonomous community
            </label>
            <select
              id="ccaa"
              value={spainRegion}
              onChange={(event) => setSpainRegion(event.target.value as SpainRegion)}
              className="field-select"
            >
              {SPAIN_REGIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {isJapan && (
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={japanInhabitant}
              onChange={(event) => setJapanInhabitant(event.target.checked)}
              className="accent-[#166534]"
            />
            Include inhabitant tax (住民税). Based on prior-year income; this run uses
            the current salary as a proxy.
          </label>
        )}
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          Enter an annual salary to see your take-home breakdown.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Annual take-home"
            value={formatCurrency(result.net, symbol, 0)}
            note={`${formatCurrency(result.net / 12, symbol, 0)} a month · effective ${formatPercent(
              result.effectiveRate
            )}${result.stateName ? ` · ${result.stateName}` : ""}${result.taxBracketLabel ? ` · ${result.taxBracketLabel}` : ""}`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Gross salary", value: formatCurrency(result.gross, symbol, 0) },
              ...(result.provinceName
                ? [
                    {
                      label: "Federal tax",
                      value: formatCurrency(result.federalTax ?? 0, symbol, 0),
                    },
                    {
                      label: `${result.provinceName} provincial tax`,
                      value: formatCurrency(result.provincialTax ?? 0, symbol, 0),
                    },
                  ]
                : result.stateName
                  ? [
                      {
                        label: "Federal tax",
                        value: formatCurrency(result.federalTax ?? 0, symbol, 0),
                        hint: "after the federal standard deduction",
                      },
                      {
                        label: `${result.stateName} state tax`,
                        value: formatCurrency(result.stateTax ?? 0, symbol, 0),
                        hint: "state income tax only",
                      },
                    ]
                  : [
                      {
                        label: "Income tax",
                        value: formatCurrency(result.incomeTax, symbol, 0),
                        hint: `${formatPercent(
                          result.gross > 0 ? (result.incomeTax / result.gross) * 100 : 0
                        )} of gross`,
                      },
                    ]),
              ...(result.soli
                ? [
                    {
                      label: "Solidarity surcharge",
                      value: formatCurrency(result.soli, symbol, 0),
                    },
                  ]
                : []),
              ...(result.inhabitantTax
                ? [
                    {
                      label: "Inhabitant tax",
                      value: formatCurrency(result.inhabitantTax, symbol, 0),
                      hint: "prior-year income; current salary used as a proxy",
                    },
                  ]
                : []),
              ...(result.localTax
                ? [
                    {
                      label: result.localTaxLabel ?? "Local tax",
                      value: formatCurrency(result.localTax, symbol, 0),
                    },
                  ]
                : []),
              { label: socialLabel, value: formatCurrency(result.socialSecurity, symbol, 0) },
              ...(result.healthContribution > 0
                ? [
                    {
                      label: result.healthLabel ?? "Health contribution",
                      value: formatCurrency(result.healthContribution, symbol, 0),
                    },
                  ]
                : []),
              ...(result.allowance > 0
                ? [{ label: "Tax-free allowance", value: formatCurrency(result.allowance, symbol, 0) }]
                : []),
              { label: "Taxable income", value: formatCurrency(result.taxable, symbol, 0) },
              {
                label: "Marginal rate",
                value: formatPercent(result.marginalRate),
                hint: "income tax on your next unit of income",
              },
              {
                label: "Net salary",
                value: formatCurrency(result.net, symbol, 0),
                emphasis: true,
              },
            ]}
          />

          <h3 className="mt-6 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
            Take-home by pay period
          </h3>
          <ResultTable
            columns={["Period", "Gross", "Tax", "Net"]}
            rows={[
              { label: "Annual", divisor: 1 },
              { label: "Monthly", divisor: 12 },
              { label: "Bi-weekly", divisor: 26 },
              { label: "Weekly", divisor: 52 },
              { label: "Daily", divisor: 260 },
              { label: "Hourly", divisor: 2080 },
            ].map(({ label, divisor }) => ({
              cells: [
                label,
                formatCurrency(result.gross / divisor, symbol, 0),
                formatCurrency(result.incomeTax / divisor, symbol, 0),
                formatCurrency(result.net / divisor, symbol, 0),
              ],
            }))}
            highlightLast
          />

          {(country.modelNotes?.length || state?.note) && (
            <details className="mt-5 border-t border-hairline pt-4">
              <summary className="cursor-pointer font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                What this estimate assumes
              </summary>
              <ul className="mt-3 space-y-1.5 text-[13px] leading-relaxed text-muted-foreground">
                {(country.modelNotes ?? []).map((note) => (
                  <li key={note}>{note}</li>
                ))}
                {state?.note && <li>{state.note}</li>}
              </ul>
            </details>
          )}

          <ResultNote>
            {country.taxYear} rates · updated {country.lastUpdated} ·{" "}
            {country.sources.map((source) => source.label).join(", ")}.
            {state ? ` ${state.name} state rates: ${state.taxYear}.` : ""} Estimates
            only; confirm with your tax authority.
          </ResultNote>
        </ResultShell>
      )}
    </CalculatorCard>
  );
}
