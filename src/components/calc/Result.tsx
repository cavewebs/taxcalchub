import type { ReactNode } from "react";

export function ResultShell({ children }: { children: ReactNode }) {
  return (
    <section
      className="mt-6 border-t border-hairline pt-5"
      aria-live="polite"
      aria-atomic="true"
    >
      {children}
    </section>
  );
}

export function ResultHeadline({
  label,
  value,
  note,
  action,
}: {
  label: string;
  value: string;
  note?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d4d4d4] pb-4">
      <div>
        <p className="result-label">{label}</p>
        <p className="result-value-lg">{value}</p>
        {note && (
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
            {note}
          </p>
        )}
      </div>
      {action && <div className="pb-1">{action}</div>}
    </div>
  );
}

export function ResultRows({
  rows,
}: {
  rows: { label: string; value: string; emphasis?: boolean; hint?: string }[];
}) {
  return (
    <dl className="mt-1">
      {rows.map((row) => (
        <div key={row.label} className="result-row">
          <dt className="result-label normal-case tracking-[0.02em]">
            {row.label}
            {row.hint && (
              <span className="ml-1.5 font-mono text-[10px] normal-case text-muted-foreground">
                {row.hint}
              </span>
            )}
          </dt>
          <dd
            className={`text-right text-[14px] font-medium tnum ${
              row.emphasis ? "text-primary" : "text-ink"
            }`}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultTable({
  columns,
  rows,
  highlightLast = false,
}: {
  columns: string[];
  rows: { cells: string[] }[];
  highlightLast?: boolean;
}) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="result-table w-full min-w-[420px] border-collapse">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={column} className={index === 0 ? "" : "text-right"}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.cells.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={
                    cellIndex === 0
                      ? "font-medium"
                      : highlightLast && cellIndex === row.cells.length - 1
                        ? "text-right font-semibold text-primary"
                        : "text-right"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ResultNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 border-t border-[#e5e5e5] pt-3 font-mono text-[10px] leading-relaxed tracking-[0.02em] text-muted-foreground">
      {children}
    </p>
  );
}
