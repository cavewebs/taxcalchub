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
import { SPAIN_REGIONS, type SpainRegion } from "@/lib/spain-regions";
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
  const [spainRegion, setSpainRegion] = useState<SpainRegion>("general");
  const [japanInhabitant, setJapanInhabitant] = useState(true);
  const country = getCountryBySlug(countrySlug);

  useQueryDefaults((params) => {
    const shared = finiteNumber(params.get("brut") ?? params.get("bruto") ?? params.get("monthly"));
    if (shared !== null && shared >= 0) setMonthly(String(shared));
    const region = params.get("ccaa");
    if (region && SPAIN_REGIONS.some((item) => item.id === region)) {
      setSpainRegion(region as SpainRegion);
    }
    if (params.get("jumin") === "0") setJapanInhabitant(false);
  });

  const monthlyGross = Number.parseFloat(monthly);
  const valid = Number.isFinite(monthlyGross) && monthlyGross >= 0 && Boolean(country);
  const money = (value: number) => formatLocaleMoney(value, locale, currency);

  const result = useMemo(() => {
    if (!valid || !country) return null;
    const annual = calculateSalaryBreakdown(country, monthlyGross * 12, {
      spainRegion: countrySlug === "spain" ? spainRegion : undefined,
      japanInhabitantTax: countrySlug === "japan" ? japanInhabitant : undefined,
    });
    return { annual, monthlyGross };
  }, [valid, country, monthlyGross, countrySlug, spainRegion, japanInhabitant]);

  useShareQuery(
    buildQuery({
      monthly: valid ? monthlyGross : "",
      ...(countrySlug === "spain" ? { ccaa: spainRegion } : {}),
      ...(countrySlug === "japan" ? { jumin: japanInhabitant ? "1" : "0" } : {}),
    })
  );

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

      {countrySlug === "spain" && (
        <div className="mt-4">
          <label htmlFor="ccaa" className="field-label">
            Comunidad autónoma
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

      {countrySlug === "japan" && (
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={japanInhabitant}
            onChange={(event) => setJapanInhabitant(event.target.checked)}
            className="accent-[#166534]"
          />
          住民税を含める（前年所得ベース。この計算は今年の給与を代理に使います）
        </label>
      )}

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
              ...(result.annual.inhabitantTax
                ? [
                    {
                      label: "住民税",
                      value: money(result.annual.inhabitantTax / 12),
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
