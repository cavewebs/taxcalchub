"use client";

import { useMemo, useState } from "react";
import { salaryToHourly } from "@/lib/calculators";
import { formatCurrency, formatNumber } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CalculatorCard from "@/components/CalculatorCard";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

export default function SalaryToHourlyCalculator() {
  const [salary, setSalary] = useState("50000");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  useQueryDefaults((params) => {
    const sharedSalary = finiteNumber(params.get("salary"));
    const sharedHours = finiteNumber(params.get("hours"));
    const sharedWeeks = finiteNumber(params.get("weeks"));

    if (sharedSalary !== null && sharedSalary >= 0) setSalary(String(sharedSalary));
    if (sharedHours !== null && sharedHours > 0) setHoursPerWeek(String(sharedHours));
    if (sharedWeeks !== null && sharedWeeks > 0) setWeeksPerYear(String(sharedWeeks));
  });

  const annual = Number.parseFloat(salary);
  const hours = Number.parseFloat(hoursPerWeek);
  const weeks = Number.parseFloat(weeksPerYear);

  const valid =
    Number.isFinite(annual) &&
    annual >= 0 &&
    Number.isFinite(hours) &&
    hours > 0 &&
    Number.isFinite(weeks) &&
    weeks > 0;

  const result = useMemo(() => {
    if (!valid) return null;
    const hourly = salaryToHourly(annual, hours, weeks);
    return {
      hourly,
      daily: hourly * (hours / 5),
      weekly: hourly * hours,
      monthly: annual / 12,
      annual,
    };
  }, [valid, annual, hours, weeks]);

  useShareQuery(
    buildQuery({
      salary: valid ? annual : "",
      hours: valid ? hours : "",
      weeks: valid ? weeks : "",
    })
  );

  return (
    <CalculatorCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="salary" className="field-label">
            Annual salary (USD)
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
        <div>
          <label htmlFor="hours" className="field-label">
            Hours per week
          </label>
          <input
            id="hours"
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
          <label htmlFor="weeks" className="field-label">
            Weeks per year
          </label>
          <input
            id="weeks"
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
          Enter a salary, hours and weeks to see the hourly rate.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Hourly rate"
            value={formatCurrency(result.hourly)}
            note={`${formatNumber(hours * weeks)} paid hours a year · ${formatCurrency(result.annual, "$", 0)} salary`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Hourly", value: formatCurrency(result.hourly), emphasis: true },
              { label: "Daily", value: formatCurrency(result.daily), hint: `${formatNumber(hours / 5)}h day` },
              { label: "Weekly", value: formatCurrency(result.weekly) },
              { label: "Monthly", value: formatCurrency(result.monthly) },
              { label: "Annual", value: formatCurrency(result.annual, "$", 0) },
            ]}
          />

          <ResultNote>
            Assumes {formatNumber(hours)} paid hours a week for {formatNumber(weeks)}{" "}
            weeks. Unpaid leave, overtime and bonuses change the result.
          </ResultNote>
        </ResultShell>
      )}
    </CalculatorCard>
  );
}
