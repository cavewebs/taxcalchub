"use client";

import { useMemo, useState } from "react";
import { countries } from "@/data/countries";
import { canadaProvinces } from "@/data/canada-provinces";
import { getStateTaxBySlug, usStateTaxes } from "@/data/us-state-tax";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { calculateSalaryBreakdown } from "@/lib/salary";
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

  const country = countries.find((item) => item.slug === selectedSlug) ?? countries[0];
  const isCanada = country.slug === "canada";
  const isUs = country.slug === "us";
  const state = isUs && selectedState ? getStateTaxBySlug(selectedState) : undefined;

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
  });

  const amount = Number.parseFloat(salary);
  const valid = Number.isFinite(amount) && amount >= 0;
  const result = useMemo(
    () =>
      valid
        ? calculateSalaryBreakdown(country, amount, {
            provinceCode: selectedProvince,
            stateCode: selectedState,
          })
        : null,
    [valid, amount, country, selectedProvince, selectedState]
  );

  useShareQuery(
    buildQuery({
      salary: valid ? Math.round(amount) : "",
      country: country.slug,
      ...(isCanada ? { province: selectedProvince } : {}),
      ...(isUs && selectedState ? { state: selectedState } : {}),
    })
  );

  const symbol = country.currencySymbol;
  const socialLabel = country.socialSecurityLabel;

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
              Adds state income tax. City and county taxes are not included.
            </span>
          </div>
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
