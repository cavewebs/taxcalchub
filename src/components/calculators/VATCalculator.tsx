"use client";

import { useMemo, useState } from "react";
import { calculateVAT } from "@/lib/calculators";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

interface VATCalculatorProps {
  defaultRate?: number;
  currencySymbol?: string;
}

export default function VATCalculator({
  defaultRate = 20,
  currencySymbol = "$",
}: VATCalculatorProps) {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(String(defaultRate));
  const [mode, setMode] = useState<"add" | "remove">("add");

  useQueryDefaults((params) => {
    const sharedAmount = finiteNumber(params.get("amount"));
    if (sharedAmount !== null && sharedAmount >= 0) setAmount(String(sharedAmount));

    const sharedRate = finiteNumber(params.get("rate"));
    if (sharedRate !== null && sharedRate >= 0) setRate(String(sharedRate));

    const sharedMode = params.get("mode");
    if (sharedMode === "add" || sharedMode === "remove") setMode(sharedMode);
  });

  const parsedAmount = Number.parseFloat(amount);
  const parsedRate = Number.parseFloat(rate);
  const valid =
    Number.isFinite(parsedAmount) &&
    parsedAmount >= 0 &&
    Number.isFinite(parsedRate) &&
    parsedRate >= 0;

  const result = useMemo(
    () => (valid ? calculateVAT(parsedAmount, parsedRate, mode === "remove") : null),
    [valid, parsedAmount, parsedRate, mode]
  );

  useShareQuery(
    buildQuery({
      amount: valid ? parsedAmount : "",
      rate: valid ? parsedRate : "",
      mode,
    })
  );

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vat-amount" className="field-label">
            {mode === "add" ? "Amount before VAT" : "Amount including VAT"}
          </label>
          <input
            id="vat-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="field-input"
            placeholder="1000"
          />
        </div>

        <div>
          <label htmlFor="vat-rate" className="field-label">
            VAT rate (%)
          </label>
          <input
            id="vat-rate"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.1"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            className="field-input"
            placeholder="20"
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="field-label">Calculation</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "add", label: "Add VAT to a net amount" },
                { value: "remove", label: "Remove VAT from a gross amount" },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-sm transition-colors duration-150 ${
                  mode === option.value
                    ? "border-primary bg-[rgba(22,101,52,0.08)] text-primary"
                    : "border-[#d4d4d4] bg-white text-ink hover:border-[#9ca3af]"
                }`}
                style={{ borderRadius: 4 }}
              >
                <input
                  type="radio"
                  name="vat-mode"
                  value={option.value}
                  checked={mode === option.value}
                  onChange={() => setMode(option.value)}
                  className="accent-[#166534]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          Enter an amount and a rate to see the VAT breakdown.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label={mode === "add" ? "Gross total" : "Net amount"}
            value={formatCurrency(mode === "add" ? result.gross : result.net, currencySymbol)}
            note={`VAT at ${formatPercent(parsedRate)} is ${formatCurrency(result.vat, currencySymbol)}`}
            action={<CopyLink label="Copy result link" />}
          />

          <ResultRows
            rows={[
              { label: "Net amount", value: formatCurrency(result.net, currencySymbol) },
              {
                label: `VAT at ${formatPercent(parsedRate)}`,
                value: formatCurrency(result.vat, currencySymbol),
                emphasis: true,
              },
              { label: "Gross amount", value: formatCurrency(result.gross, currencySymbol) },
            ]}
          />

          <ResultNote>
            {mode === "add"
              ? "Gross = net × (1 + rate)."
              : "Net = gross ÷ (1 + rate), which is not the same as taking the rate off the gross."}
          </ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
