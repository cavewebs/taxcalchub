"use client";

import { useMemo, useState } from "react";
import {
  FX_CURRENCY_LABELS,
  FX_CURRENCIES,
  FX_DATE_LABEL,
  FX_SOURCE_LABEL,
} from "@/data/fx-rates";
import {
  locationSelectGroups,
  type CompareLocation,
} from "@/lib/compare-locations";
import {
  COMPARE_QUERY_DEFAULTS,
  MAX_COMPARE_TO,
  compareTakeHome,
  moveStart,
  parseCompareQuery,
  serializeCompareQuery,
  type CompareQuery,
} from "@/lib/take-home-compare";
import { useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CalculatorCard from "@/components/CalculatorCard";
import CopyLink from "@/components/calc/CopyLink";
import TakeHomeResults from "@/components/compare/TakeHomeResults";

function LocationSelect({
  id,
  label,
  value,
  onChange,
  exclude,
  groups,
  allowEmpty,
  emptyLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (id: string) => void;
  exclude?: Set<string>;
  groups: ReturnType<typeof locationSelectGroups>;
  allowEmpty?: boolean;
  emptyLabel?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="field-select"
      >
        {allowEmpty ? <option value="">{emptyLabel ?? "Choose a location"}</option> : null}
        {groups.map((group) => (
          <optgroup key={group.group} label={group.group}>
            {group.options.map((location) => (
              <option
                key={location.id}
                value={location.id}
                disabled={exclude?.has(location.id) && location.id !== value}
              >
                {location.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

function Chip({
  location,
  onRemove,
}: {
  location: CompareLocation;
  onRemove: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 border border-[#d4d4d4] bg-white py-0.5 pl-2.5 pr-0.5 text-sm text-ink">
      {location.shortLabel}
      <button
        type="button"
        onClick={onRemove}
        className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground hover:text-primary"
        aria-label={`Remove ${location.shortLabel} from comparison`}
      >
        Remove
      </button>
    </span>
  );
}

export default function TakeHomeCompare({
  initialQuery = COMPARE_QUERY_DEFAULTS,
  readUrl = true,
}: {
  initialQuery?: CompareQuery;
  readUrl?: boolean;
}) {
  const [salary, setSalary] = useState(String(initialQuery.salary));
  const [currency, setCurrency] = useState(initialQuery.currency);
  const [from, setFrom] = useState(initialQuery.from);
  const [to, setTo] = useState<string[]>(initialQuery.to);
  const [addId, setAddId] = useState("");

  const groups = useMemo(() => locationSelectGroups(), []);

  useQueryDefaults((params) => {
    if (!readUrl) return;
    const hasAny =
      params.has("salary") ||
      params.has("cur") ||
      params.has("from") ||
      params.has("to");
    if (!hasAny) return;
    const parsed = parseCompareQuery(params);
    setSalary(String(parsed.salary));
    setCurrency(parsed.currency);
    setFrom(parsed.from);
    setTo(parsed.to);
  });

  const amount = Number.parseFloat(salary);
  const valid = Number.isFinite(amount) && amount >= 0;
  const query: CompareQuery = {
    salary: valid ? amount : initialQuery.salary,
    currency,
    from,
    to,
  };

  const comparison = compareTakeHome(query);

  useShareQuery(serializeCompareQuery(comparison.query));

  const selected = new Set([from, ...to]);
  const atMax = to.length >= MAX_COMPARE_TO;
  const startLocation = comparison.start.location;

  function changeFrom(next: string) {
    if (!next) return;
    const moved = moveStart({ salary: query.salary, currency, from, to }, next);
    setFrom(moved.from);
    setTo(moved.to);
  }

  function addLocation(id: string) {
    setAddId("");
    if (!id || id === from || to.includes(id) || to.length >= MAX_COMPARE_TO) return;
    setTo((current) => [...current, id]);
  }

  function removeLocation(id: string) {
    setTo((current) => current.filter((item) => item !== id));
  }

  return (
    <div className="space-y-8">
      <CalculatorCard>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            Enter a gross annual salary once, pick where you are, then add states
            or countries. Each location is taxed in its own currency, then converted
            to {currency} with {FX_SOURCE_LABEL} ({FX_DATE_LABEL}).
          </p>
          <CopyLink label="Copy comparison link" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="compare-salary" className="field-label">
              Gross annual salary
            </label>
            <input
              id="compare-salary"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              value={salary}
              onChange={(event) => setSalary(event.target.value)}
              className="field-input"
              placeholder="80000"
            />
          </div>
          <div>
            <label htmlFor="compare-currency" className="field-label">
              Display currency
            </label>
            <select
              id="compare-currency"
              value={currency}
              onChange={(event) => setCurrency(event.target.value)}
              className="field-select"
            >
              {FX_CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {code} · {FX_CURRENCY_LABELS[code] ?? code}
                </option>
              ))}
            </select>
          </div>
          <LocationSelect
            id="compare-from"
            label="Starting location"
            value={from}
            onChange={changeFrom}
            groups={groups}
          />
        </div>

        <fieldset className="mt-5">
          <legend className="field-label">Comparison locations</legend>
          <div className="flex flex-wrap gap-2">
            {to.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Add a state or country to compare with {startLocation.shortLabel}.
              </p>
            ) : (
              comparison.rows
                .filter((row) => !row.isStart)
                .map((row) => (
                  <Chip
                    key={row.location.id}
                    location={row.location}
                    onRemove={() => removeLocation(row.location.id)}
                  />
                ))
            )}
          </div>
          <div className="mt-3 max-w-md">
            <LocationSelect
              id="compare-add"
              label="Add a location"
              value={addId}
              onChange={addLocation}
              groups={groups}
              exclude={selected}
              allowEmpty
              emptyLabel={
                atMax
                  ? `Maximum of ${MAX_COMPARE_TO} comparison locations`
                  : "Choose a state or country"
              }
            />
            {atMax ? (
              <span className="field-hint">
                Remove a location if you want to add another. Cap is {MAX_COMPARE_TO}{" "}
                besides the starting location.
              </span>
            ) : null}
          </div>
        </fieldset>
      </CalculatorCard>

      <div aria-live="polite">
        {valid ? (
          <TakeHomeResults comparison={comparison} />
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a salary of 0 or more to compare take-home pay.
          </p>
        )}
      </div>
    </div>
  );
}
