"use client";

import { useMemo, useState } from "react";
import { calculateFreelanceRate } from "@/lib/calculators";
import { formatCurrency, formatNumber } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

interface FreelanceRateCalculatorProps {
  defaultAnnualIncome?: number;
}

export default function FreelanceRateCalculator({
  defaultAnnualIncome,
}: FreelanceRateCalculatorProps) {
  const [annualIncome, setAnnualIncome] = useState(
    defaultAnnualIncome ? String(defaultAnnualIncome) : "60000"
  );
  const [billableHours, setBillableHours] = useState("30");
  const [weeksPerYear, setWeeksPerYear] = useState("48");
  const [overhead, setOverhead] = useState("20");

  useQueryDefaults((params) => {
    const income = finiteNumber(params.get("income"));
    const hours = finiteNumber(params.get("hours"));
    const weeks = finiteNumber(params.get("weeks"));
    const oh = finiteNumber(params.get("overhead"));

    if (income !== null && income > 0) setAnnualIncome(String(income));
    if (hours !== null && hours > 0) setBillableHours(String(hours));
    if (weeks !== null && weeks > 0) setWeeksPerYear(String(weeks));
    if (oh !== null && oh >= 0) setOverhead(String(oh));
  });

  const income = Number.parseFloat(annualIncome);
  const hours = Number.parseFloat(billableHours);
  const weeks = Number.parseFloat(weeksPerYear);
  const oh = Number.parseFloat(overhead);

  const valid =
    Number.isFinite(income) &&
    income > 0 &&
    Number.isFinite(hours) &&
    hours > 0 &&
    Number.isFinite(weeks) &&
    weeks > 0 &&
    Number.isFinite(oh) &&
    oh >= 0;

  const result = useMemo(
    () => (valid ? calculateFreelanceRate(income, hours, weeks, oh) : null),
    [valid, income, hours, weeks, oh]
  );

  useShareQuery(
    buildQuery({
      income: valid ? income : "",
      hours: valid ? hours : "",
      weeks: valid ? weeks : "",
      overhead: valid ? oh : "",
    })
  );

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="annualIncome" className="field-label">
            Target annual income (USD)
          </label>
          <input
            id="annualIncome"
            type="number"
            inputMode="decimal"
            min="0"
            step="1000"
            value={annualIncome}
            onChange={(event) => setAnnualIncome(event.target.value)}
            className="field-input"
            placeholder="60000"
          />
        </div>

        <div>
          <label htmlFor="overhead" className="field-label">
            Overhead (%)
          </label>
          <input
            id="overhead"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="1"
            value={overhead}
            onChange={(event) => setOverhead(event.target.value)}
            className="field-input"
            placeholder="20"
          />
          <span className="field-hint">Software, insurance, equipment, admin time.</span>
        </div>

        <div>
          <label htmlFor="billableHours" className="field-label">
            Billable hours per week
          </label>
          <input
            id="billableHours"
            type="number"
            inputMode="decimal"
            min="1"
            max="80"
            step="1"
            value={billableHours}
            onChange={(event) => setBillableHours(event.target.value)}
            className="field-input"
            placeholder="30"
          />
        </div>

        <div>
          <label htmlFor="weeksPerYear" className="field-label">
            Working weeks per year
          </label>
          <input
            id="weeksPerYear"
            type="number"
            inputMode="decimal"
            min="1"
            max="52"
            step="1"
            value={weeksPerYear}
            onChange={(event) => setWeeksPerYear(event.target.value)}
            className="field-input"
            placeholder="48"
          />
        </div>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          Enter a target income to see the rate you need to charge.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Hourly rate"
            value={formatCurrency(result.hourlyRate)}
            note={`${formatNumber(hours * weeks)} billable hours a year · ${formatCurrency(
              result.dayRate
            )} a day`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              {
                label: "Revenue needed",
                value: formatCurrency(income * (1 + oh / 100)),
                hint: `income + ${formatNumber(oh)}% overhead`,
              },
              { label: "Hourly rate", value: formatCurrency(result.hourlyRate), emphasis: true },
              { label: "Day rate (8 hours)", value: formatCurrency(result.dayRate) },
              { label: "Monthly revenue", value: formatCurrency(result.monthlyRevenue) },
              { label: "Annual revenue", value: formatCurrency(result.monthlyRevenue * 12) },
            ]}
          />

          <ResultNote>
            The day rate assumes an 8-hour day. Overhead covers costs you carry
            instead of an employer. Estimates only; your market rate may differ.
          </ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
