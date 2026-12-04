"use client";

import { useMemo, useState } from "react";
import { dayRateToAnnual } from "@/lib/calculators";
import { formatCurrency, formatNumber } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

export default function DayRateToSalaryCalculator() {
  const [dayRate, setDayRate] = useState("500");
  const [daysPerWeek, setDaysPerWeek] = useState("5");
  const [weeksPerYear, setWeeksPerYear] = useState("48");

  useQueryDefaults((params) => {
    const rate = finiteNumber(params.get("rate"));
    const days = finiteNumber(params.get("days"));
    const weeks = finiteNumber(params.get("weeks"));

    if (rate !== null && rate > 0) setDayRate(String(rate));
    if (days !== null && days > 0) setDaysPerWeek(String(days));
    if (weeks !== null && weeks > 0) setWeeksPerYear(String(weeks));
  });

  const rate = Number.parseFloat(dayRate);
  const days = Number.parseFloat(daysPerWeek);
  const weeks = Number.parseFloat(weeksPerYear);

  const valid =
    Number.isFinite(rate) &&
    rate > 0 &&
    Number.isFinite(days) &&
    days > 0 &&
    Number.isFinite(weeks) &&
    weeks > 0;

  const result = useMemo(() => {
    if (!valid) return null;
    const annual = dayRateToAnnual(rate, days, weeks);
    return {
      annual,
      monthly: annual / 12,
      weekly: rate * days,
      workingDays: days * weeks,
    };
  }, [valid, rate, days, weeks]);

  useShareQuery(
    buildQuery({
      rate: valid ? rate : "",
      days: valid ? days : "",
      weeks: valid ? weeks : "",
    })
  );

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="dayRate" className="field-label">
            Day rate (USD)
          </label>
          <input
            id="dayRate"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={dayRate}
            onChange={(event) => setDayRate(event.target.value)}
            className="field-input"
            placeholder="500"
          />
        </div>
        <div>
          <label htmlFor="daysPerWeek" className="field-label">
            Working days per week
          </label>
          <input
            id="daysPerWeek"
            type="number"
            inputMode="decimal"
            min="1"
            max="7"
            step="1"
            value={daysPerWeek}
            onChange={(event) => setDaysPerWeek(event.target.value)}
            className="field-input"
            placeholder="5"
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
          Enter a day rate to see the salary equivalent.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Salary equivalent"
            value={formatCurrency(result.annual, "$", 0)}
            note={`${formatNumber(result.workingDays)} working days a year · ${formatCurrency(
              result.monthly,
              "$",
              0
            )} a month`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Annual", value: formatCurrency(result.annual, "$", 0), emphasis: true },
              { label: "Monthly", value: formatCurrency(result.monthly) },
              { label: "Weekly", value: formatCurrency(result.weekly) },
              { label: "Day rate", value: formatCurrency(rate) },
              { label: "Working days", value: formatNumber(result.workingDays) },
            ]}
          />

          <ResultNote>
            Gross equivalent, before overhead, unpaid holiday, sick days and tax.
            A contractor usually needs more than the matching salary to break
            even.
          </ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
