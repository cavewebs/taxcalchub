"use client";

import { useMemo, useState } from "react";
import { usStates } from "@/data/us-states";
import { calculateSalesTax } from "@/lib/calculators";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

interface SalesTaxCalculatorProps {
  defaultStateSlug?: string;
}

export default function SalesTaxCalculator({ defaultStateSlug }: SalesTaxCalculatorProps) {
  const initial = usStates.find((state) => state.slug === defaultStateSlug) ?? usStates[0];
  const [amount, setAmount] = useState("100");
  const [selectedSlug, setSelectedSlug] = useState(initial.slug);
  const [includeLocal, setIncludeLocal] = useState(true);

  const state = usStates.find((item) => item.slug === selectedSlug) ?? usStates[0];

  useQueryDefaults((params) => {
    const sharedAmount = finiteNumber(params.get("amount"));
    if (sharedAmount !== null && sharedAmount >= 0) setAmount(String(sharedAmount));

    if (!defaultStateSlug) {
      const sharedState = params.get("state");
      if (sharedState && usStates.some((item) => item.slug === sharedState)) {
        setSelectedSlug(sharedState);
      }
    }

    const sharedLocal = params.get("local");
    if (sharedLocal === "0" || sharedLocal === "1") setIncludeLocal(sharedLocal === "1");
  });

  const parsedAmount = Number.parseFloat(amount);
  const valid = Number.isFinite(parsedAmount) && parsedAmount >= 0;
  const localRate = includeLocal ? state.avgLocalRate : 0;

  const result = useMemo(
    () => (valid ? calculateSalesTax(parsedAmount, state.stateTaxRate, localRate) : null),
    [valid, parsedAmount, state.stateTaxRate, localRate]
  );

  useShareQuery(
    buildQuery({
      amount: valid ? parsedAmount : "",
      state: state.slug,
      local: includeLocal ? 1 : 0,
    })
  );

  const combinedRate = state.stateTaxRate + (includeLocal ? state.avgLocalRate : 0);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sales-amount" className="field-label">
            Purchase amount (USD)
          </label>
          <input
            id="sales-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="field-input"
            placeholder="100"
          />
        </div>

        <div>
          <label htmlFor="sales-state" className="field-label">
            State
          </label>
          <select
            id="sales-state"
            value={selectedSlug}
            onChange={(event) => setSelectedSlug(event.target.value)}
            className="field-select"
          >
            {usStates.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name} ({item.abbreviation})
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-start gap-2.5 sm:col-span-2">
          <input
            type="checkbox"
            checked={includeLocal}
            onChange={(event) => setIncludeLocal(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#166534]"
          />
          <span className="text-sm leading-relaxed text-ink">
            Include average local tax
            <span className="ml-1.5 font-mono text-[11px] text-muted-foreground tnum">
              {formatPercent(state.avgLocalRate)}
            </span>
            <span className="field-hint">
              Statewide average, not a city rate. Some items are exempt.
            </span>
          </span>
        </label>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          Enter a purchase amount to see the sales tax.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Total at checkout"
            value={formatCurrency(result.total)}
            note={`${state.name} · ${formatPercent(combinedRate)} combined`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Subtotal", value: formatCurrency(result.subtotal) },
              {
                label: `State tax (${formatPercent(state.stateTaxRate)})`,
                value: formatCurrency(result.stateTax),
              },
              {
                label: `Average local tax (${formatPercent(localRate)})`,
                value: formatCurrency(result.localTax),
              },
              {
                label: "Total",
                value: formatCurrency(result.total),
                emphasis: true,
              },
            ]}
          />

          <ResultNote>
            {state.taxYear} rates · updated {state.lastUpdated} ·{" "}
            {state.sources.map((source) => source.label).join(", ")}. Estimates
            only; confirm with the state tax authority.
          </ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
