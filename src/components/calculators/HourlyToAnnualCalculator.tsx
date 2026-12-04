"use client";

import { useMemo, useState } from "react";
import { hourlyToAnnual } from "@/lib/calculators";
import { formatCurrency, formatNumber } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

export default function HourlyToAnnualCalculator() {
  const [hourlyRate, setHourlyRate] = useState("35");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  useQueryDefaults((params) => {
    const rate = finiteNumber(params.get("rate"));
    const hours = finiteNumber(params.get("hours"));
    const weeks = finiteNumber(params.get("weeks"));

    if (rate !== null && rate > 0) setHourlyRate(String(rate));
    if (hours !== null && hours > 0) setHoursPerWeek(String(hours));
    if (weeks !== null && weeks > 0) setWeeksPerYear(String(weeks));
  });

  const rate = Number.parseFloat(hourlyRate);
  const hours = Number.parseFloat(hoursPerWeek);
  const weeks = Number.parseFloat(weeksPerYear);

  const valid =
    Number.isFinite(rate) &&
    rate > 0 &&
    Number.isFinite(hours) &&
    hours > 0 &&
    Number.isFinite(weeks) &&
    weeks > 0;

  const result = useMemo(() => {
    if (!valid) return null;
    const annual = hourlyToAnnual(rate, hours, weeks);
    return {
      annual,
      monthly: annual / 12,
      weekly: rate * hours,
      daily: rate * 8,
    };
  }, [valid, rate, hours, weeks]);

  useShareQuery(
    buildQuery({
      rate: valid ? rate : "",
      hours: valid ? hours : "",
      weeks: valid ? weeks : "",
    })
  );

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="hourlyRate" className="field-label">
            Hourly rate (USD)
          </label>
          <input
            id="hourlyRate"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            value={hourlyRate}
            onChange={(event) => setHourlyRate(event.target.value)}
            className="field-input"
            placeholder="35"
          />
        </div>
        <div>
          <label htmlFor="hoursPerWeek" className="field-label">
            Hours per week
          </label>
          <input
            id="hoursPerWeek"
            type="number"
            inputMode="decimal"
            min="1"
            max="168"
            step="1"
            value={hoursPerWeek}
            onChange={(event) => setHoursPerWeek(event.target.value)}
            className="field-input"
            placeholder="40"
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
            placeholder="52"
          />
        </div>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          Enter an hourly rate to see the annual equivalent.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Annual salary"
            value={formatCurrency(result.annual, "$", 0)}
            note={`${formatNumber(hours * weeks)} paid hours a year · ${formatCurrency(result.monthly, "$", 0)} a month`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Annual", value: formatCurrency(result.annual, "$", 0), emphasis: true },
              { label: "Monthly", value: formatCurrency(result.monthly) },
              { label: "Weekly", value: formatCurrency(result.weekly) },
              { label: "Daily", value: formatCurrency(result.daily), hint: "8h day" },
              { label: "Hourly", value: formatCurrency(rate) },
            ]}
          />

          <ResultNote>
            Before tax and deductions. Assumes {formatNumber(hours)} hours a week
            for {formatNumber(weeks)} weeks, and does not include overtime, tips
            or unpaid leave.
          </ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
