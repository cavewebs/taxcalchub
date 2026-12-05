import Link from "next/link";
import { FX_DATE_LABEL, FX_SOURCE_LABEL, FX_SOURCE_URL } from "@/data/fx-rates";
import { formatMoneyIso, formatPercent } from "@/lib/formatting";
import type { TakeHomeComparison, TakeHomeRow } from "@/lib/take-home-compare";

function DualMoney({
  display,
  local,
  displayCurrency,
  localCurrency,
  decimals = 0,
}: {
  display: number;
  local: number;
  displayCurrency: string;
  localCurrency: string;
  decimals?: number;
}) {
  const primary = formatMoneyIso(display, displayCurrency, decimals);
  if (localCurrency === displayCurrency) {
    return <span className="tnum">{primary}</span>;
  }
  return (
    <span className="tnum">
      {primary}
      <span className="mt-0.5 block font-mono text-[10px] font-normal uppercase tracking-[0.06em] text-muted-foreground">
        {formatMoneyIso(local, localCurrency, decimals)} local
      </span>
    </span>
  );
}

function diffCopy(row: TakeHomeRow, startLabel: string, currency: string): string {
  if (row.isStart) return "Starting location";
  const rounded = Math.round(row.diffVsStart);
  if (rounded === 0) return `Same net as ${startLabel}`;
  const amount = formatMoneyIso(Math.abs(row.diffVsStart), currency, 0);
  return rounded > 0
    ? `${amount} more than ${startLabel}`
    : `${amount} less than ${startLabel}`;
}

function ResultCard({
  row,
  startLabel,
  displayCurrency,
}: {
  row: TakeHomeRow;
  startLabel: string;
  displayCurrency: string;
}) {
  const localCurrency = row.location.currency;
  const showRegional = row.local.regionalTax > 0 || row.location.kind !== "country";

  return (
    <article
      className={`flex flex-col border bg-card p-4 sm:p-5 ${
        row.isBest ? "border-primary" : "border-[#e5e5e5]"
      }`}
      style={{ borderRadius: 4 }}
      aria-labelledby={`loc-${row.location.id}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3
            id={`loc-${row.location.id}`}
            className="text-[17px] font-semibold tracking-[-0.01em] text-ink"
          >
            {row.location.shortLabel}
          </h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
            {row.isStart ? "Starting location" : "Comparison"} · {row.location.taxYear}
          </p>
        </div>
        {row.isBest ? (
          <span className="border border-primary px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-primary">
            Highest take-home
          </span>
        ) : null}
      </div>

      <p className="result-value-lg mt-4">
        <DualMoney
          display={row.display.net}
          local={row.local.net}
          displayCurrency={displayCurrency}
          localCurrency={localCurrency}
        />
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {diffCopy(row, startLabel, displayCurrency)} · monthly{" "}
        <DualMoney
          display={row.display.monthly}
          local={row.local.monthly}
          displayCurrency={displayCurrency}
          localCurrency={localCurrency}
        />
      </p>

      <dl className="mt-4 border-t border-[#e5e5e5] pt-1">
        <div className="result-row">
          <dt className="result-label">Gross</dt>
          <dd>
            <DualMoney
              display={row.display.gross}
              local={row.local.gross}
              displayCurrency={displayCurrency}
              localCurrency={localCurrency}
            />
          </dd>
        </div>
        <div className="result-row">
          <dt className="result-label">
            {row.location.kind === "country" ? "Income tax" : "Federal income tax"}
          </dt>
          <dd>
            <DualMoney
              display={row.display.federalTax}
              local={row.local.federalTax}
              displayCurrency={displayCurrency}
              localCurrency={localCurrency}
            />
          </dd>
        </div>
        {showRegional ? (
          <div className="result-row">
            <dt className="result-label">{row.regionalLabel}</dt>
            <dd>
              <DualMoney
                display={row.display.regionalTax}
                local={row.local.regionalTax}
                displayCurrency={displayCurrency}
                localCurrency={localCurrency}
              />
            </dd>
          </div>
        ) : null}
        <div className="result-row">
          <dt className="result-label">{row.socialLabel}</dt>
          <dd>
            <DualMoney
              display={row.display.socialSecurity}
              local={row.local.socialSecurity}
              displayCurrency={displayCurrency}
              localCurrency={localCurrency}
            />
          </dd>
        </div>
        {row.local.healthContribution > 0 ? (
          <div className="result-row">
            <dt className="result-label">{row.healthLabel ?? "Health contribution"}</dt>
            <dd>
              <DualMoney
                display={row.display.healthContribution}
                local={row.local.healthContribution}
                displayCurrency={displayCurrency}
                localCurrency={localCurrency}
              />
            </dd>
          </div>
        ) : null}
        <div className="result-row">
          <dt className="result-label">Effective rate</dt>
          <dd className="tnum">{formatPercent(row.effectiveRate)}</dd>
        </div>
      </dl>

      {row.location.caveats.length > 0 ? (
        <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
          {row.location.caveats.map((caveat) => (
            <li key={caveat}>{caveat}</li>
          ))}
        </ul>
      ) : null}

      <p className="mt-auto pt-3">
        <Link
          href={row.location.href}
          className="font-mono text-[10px] uppercase tracking-[0.06em] text-primary hover:text-primary-hover"
        >
          Open {row.location.shortLabel} calculator →
        </Link>
      </p>
    </article>
  );
}

export default function TakeHomeResults({
  comparison,
}: {
  comparison: TakeHomeComparison;
}) {
  const { query, rows, start } = comparison;
  const startLabel = start.location.shortLabel;

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded border border-[#e5e5e5]">
        <table className="result-table w-full min-w-[36rem] text-sm">
          <caption className="sr-only">
            Take-home pay by location in {query.currency}, ranked with the starting
            location first
          </caption>
          <thead>
            <tr>
              <th scope="col">Location</th>
              <th scope="col" className="text-right">
                Gross
              </th>
              <th scope="col" className="text-right">
                Income tax
              </th>
              <th scope="col" className="text-right">
                Social
              </th>
              <th scope="col" className="text-right">
                Net / year
              </th>
              <th scope="col" className="text-right">
                vs {startLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.location.id} className={row.isBest ? "bg-[#f3faf5]" : undefined}>
                <th scope="row" className="text-left font-medium">
                  {row.location.shortLabel}
                  {row.isBest ? (
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.06em] text-primary">
                      Highest
                    </span>
                  ) : null}
                </th>
                <td className="text-right">
                  {formatMoneyIso(row.display.gross, query.currency, 0)}
                </td>
                <td className="text-right">
                  {formatMoneyIso(row.display.incomeTax, query.currency, 0)}
                </td>
                <td className="text-right">
                  {formatMoneyIso(
                    row.display.socialSecurity + row.display.healthContribution,
                    query.currency,
                    0
                  )}
                </td>
                <td className="text-right font-medium">
                  {formatMoneyIso(row.display.net, query.currency, 0)}
                </td>
                <td className="text-right">{diffCopy(row, startLabel, query.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => (
          <ResultCard
            key={row.location.id}
            row={row}
            startLabel={startLabel}
            displayCurrency={query.currency}
          />
        ))}
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Tax and social deductions only. Cost of living, rent, and benefits are not
        included. Cross-currency amounts use {FX_SOURCE_LABEL} for {FX_DATE_LABEL} (
        <a
          href={FX_SOURCE_URL}
          className="text-primary underline-offset-2 hover:underline"
        >
          eurofxref-daily.xml
        </a>
        ). Converted via the euro. Not live market rates.
      </p>
    </div>
  );
}
