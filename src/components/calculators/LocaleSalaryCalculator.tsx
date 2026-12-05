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
import type { Locale } from "@/data/locale-routes";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { calculateSalaryBreakdown } from "@/lib/salary";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";

export interface LocaleSalaryLabels {
  grossLabel: string;
  netLabel: string;
  taxLabel: string;
  socialLabel: string;
  healthLabel?: string;
  monthGross: string;
  monthNet: string;
  yearGross: string;
  yearNet: string;
  empty: string;
  copy: string;
  yearPrefix: string;
  caveats: string[];
}

export default function LocaleSalaryCalculator({
  locale,
  countrySlug,
  currency,
  defaultMonthly,
  labels,
}: {
  locale: Locale;
  countrySlug: string;
  currency: string;
  defaultMonthly: string;
  labels: LocaleSalaryLabels;
}) {
  const [monthly, setMonthly] = useState(defaultMonthly);
  const country = getCountryBySlug(countrySlug);

  useQueryDefaults((params) => {
    const shared = finiteNumber(params.get("brut") ?? params.get("bruto") ?? params.get("monthly"));
    if (shared !== null && shared >= 0) setMonthly(String(shared));
  });

  const monthlyGross = Number.parseFloat(monthly);
  const valid = Number.isFinite(monthlyGross) && monthlyGross >= 0 && Boolean(country);
  const money = (value: number) => formatLocaleMoney(value, locale, currency);

  const result = useMemo(() => {
    if (!valid || !country) return null;
    const annual = calculateSalaryBreakdown(country, monthlyGross * 12);
    return { annual, monthlyGross };
  }, [valid, country, monthlyGross]);

  useShareQuery(buildQuery({ monthly: valid ? monthlyGross : "" }));

  return (
    <CalculatorCard>
      <div>
        <label htmlFor="monthly-gross" className="field-label">
          {labels.grossLabel}
        </label>
        <input
          id="monthly-gross"
          type="number"
          inputMode="decimal"
          min="0"
          step={currency === "JPY" ? 10000 : 50}
          value={monthly}
          onChange={(event) => setMonthly(event.target.value)}
          className="field-input"
        />
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground">
          {labels.empty}
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label={labels.netLabel}
            value={money(result.annual.net / 12)}
            note={`${labels.yearPrefix}${money(result.annual.net)}`}
            action={<CopyLink label={labels.copy} />}
          />
          <ResultRows
            rows={[
              { label: labels.monthGross, value: money(result.monthlyGross) },
              {
                label: labels.taxLabel,
                value: money(result.annual.incomeTax / 12),
                emphasis: true,
              },
              ...(result.annual.socialSecurity
                ? [
                    {
                      label: labels.socialLabel,
                      value: money(result.annual.socialSecurity / 12),
                    },
                  ]
                : []),
              ...(result.annual.healthContribution && labels.healthLabel
                ? [
                    {
                      label: labels.healthLabel,
                      value: money(result.annual.healthContribution / 12),
                    },
                  ]
                : []),
              { label: labels.monthNet, value: money(result.annual.net / 12) },
              { label: labels.yearGross, value: money(result.annual.gross) },
              { label: labels.yearNet, value: money(result.annual.net) },
            ]}
          />
          <ResultNote>
            {labels.caveats.map((line) => (
              <span key={line} className="mt-2 block first:mt-0">
                {line}
              </span>
            ))}
          </ResultNote>
        </ResultShell>
      )}
    </CalculatorCard>
  );
}
