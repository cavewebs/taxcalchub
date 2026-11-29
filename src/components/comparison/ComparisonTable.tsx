"use client";

import { useState, useMemo } from "react";

export interface ComparisonColumn {
  key: string;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
}

export interface ComparisonTableProps {
  data: Record<string, unknown>[];
  columns: ComparisonColumn[];
  defaultSortKey?: string;
  defaultSortDirection?: "asc" | "desc";
  filterable?: boolean;
  filterPlaceholder?: string;
  caption?: string;
}

function SortIcon({ direction }: { direction: "asc" | "desc" | "none" }) {
  if (direction === "asc") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 16l5-5 5 5" />
      </svg>
    );
  }
  if (direction === "desc") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 8l5 5 5-5" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 16l5-5 5 5" />
      <path d="M7 8l5 5 5-5" />
    </svg>
  );
}

export function ComparisonTable({
  data,
  columns,
  defaultSortKey,
  defaultSortDirection = "desc",
  filterable = false,
  filterPlaceholder = "Filter...",
  caption,
}: ComparisonTableProps) {
  const [sortKey, setSortKey] = useState<string | null>(defaultSortKey ?? null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">(defaultSortDirection);
  const [filter, setFilter] = useState("");

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Filter
    if (filterable && filter) {
      const lowerFilter = filter.toLowerCase();
      result = result.filter((item) =>
        columns.some((col) =>
          String(item[col.key]).toLowerCase().includes(lowerFilter)
        )
      );
    }

    // Sort
    if (sortKey) {
      const column = columns.find((c) => c.key === sortKey);
      if (column?.sortable) {
        result.sort((a, b) => {
          const aVal = a[sortKey];
          const bVal = b[sortKey];
          if (aVal == null && bVal == null) return 0;
          if (aVal == null) return 1;
          if (bVal == null) return -1;
          const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
          return sortDirection === "asc" ? cmp : -cmp;
        });
      }
    }

    return result;
  }, [data, columns, filter, filterable, sortKey, sortDirection]);

  const handleSort = (key: string) => {
    const column = columns.find((c) => c.key === key);
    if (!column?.sortable) return;

    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection(defaultSortDirection);
    }
  };

  const getSortDirection = (key: string) => {
    if (sortKey !== key) return "none";
    return sortDirection;
  };

  return (
    <div className="overflow-x-auto">
      {filterable && (
        <div className="mb-4">
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={filterPlaceholder}
            className="w-full max-w-md px-4 py-2 border border-card-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
          />
        </div>
      )}
      <table className="w-full text-sm" role="table">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-border text-left">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`pb-2 font-medium text-muted-foreground ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : ""} ${col.className ?? ""}`}
              >
                {col.sortable ? (
                  <button
                    onClick={() => handleSort(col.key)}
                    className="flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    {col.header}
                    <SortIcon direction={getSortDirection(col.key)} />
                  </button>
                ) : (
                  col.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {filteredAndSortedData.map((item, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-muted/50">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`py-2.5 ${col.align === "center" ? "text-center" : col.align === "right" ? "text-right" : ""} ${col.className ?? ""}`}
                >
                  {String(item[col.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
          {filteredAndSortedData.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-muted-foreground">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted-foreground">
        Showing {filteredAndSortedData.length} of {data.length} items
      </p>
    </div>
  );
}