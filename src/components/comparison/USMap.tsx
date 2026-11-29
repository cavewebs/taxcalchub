"use client";

import { useState } from "react";
import { usStates } from "@/data/us-states";
import { formatPercent } from "@/lib/formatting";

interface USMapProps {
  onStateClick?: (stateSlug: string) => void;
  highlightedState?: string;
}

// Simplified US state paths for SVG map (abbreviated for key states)
// In production, use a proper topojson/geojson US map
const stateCoords: Record<string, { x: number; y: number; name: string; abbr: string }> = {
  "alabama": { x: 580, y: 380, name: "Alabama", abbr: "AL" },
  "alaska": { x: 50, y: 500, name: "Alaska", abbr: "AK" },
  "arizona": { x: 180, y: 420, name: "Arizona", abbr: "AZ" },
  "arkansas": { x: 500, y: 370, name: "Arkansas", abbr: "AR" },
  "california": { x: 50, y: 350, name: "California", abbr: "CA" },
  "colorado": { x: 300, y: 280, name: "Colorado", abbr: "CO" },
  "connecticut": { x: 780, y: 180, name: "Connecticut", abbr: "CT" },
  "delaware": { x: 760, y: 230, name: "Delaware", abbr: "DE" },
  "florida": { x: 620, y: 450, name: "Florida", abbr: "FL" },
  "georgia": { x: 620, y: 360, name: "Georgia", abbr: "GA" },
  "hawaii": { x: 30, y: 520, name: "Hawaii", abbr: "HI" },
  "idaho": { x: 130, y: 180, name: "Idaho", abbr: "ID" },
  "illinois": { x: 570, y: 260, name: "Illinois", abbr: "IL" },
  "indiana": { x: 610, y: 260, name: "Indiana", abbr: "IN" },
  "iowa": { x: 500, y: 240, name: "Iowa", abbr: "IA" },
  "kansas": { x: 430, y: 300, name: "Kansas", abbr: "KS" },
  "kentucky": { x: 600, y: 290, name: "Kentucky", abbr: "KY" },
  "louisiana": { x: 510, y: 410, name: "Louisiana", abbr: "LA" },
  "maine": { x: 820, y: 120, name: "Maine", abbr: "ME" },
  "maryland": { x: 750, y: 240, name: "Maryland", abbr: "MD" },
  "massachusetts": { x: 800, y: 180, name: "Massachusetts", abbr: "MA" },
  "michigan": { x: 630, y: 200, name: "Michigan", abbr: "MI" },
  "minnesota": { x: 520, y: 140, name: "Minnesota", abbr: "MN" },
  "mississippi": { x: 550, y: 390, name: "Mississippi", abbr: "MS" },
  "missouri": { x: 520, y: 310, name: "Missouri", abbr: "MO" },
  "montana": { x: 230, y: 120, name: "Montana", abbr: "MT" },
  "nebraska": { x: 420, y: 240, name: "Nebraska", abbr: "NE" },
  "nevada": { x: 120, y: 280, name: "Nevada", abbr: "NV" },
  "new-hampshire": { x: 790, y: 150, name: "New Hampshire", abbr: "NH" },
  "new-jersey": { x: 770, y: 210, name: "New Jersey", abbr: "NJ" },
  "new-mexico": { x: 250, y: 380, name: "New Mexico", abbr: "NM" },
  "new-york": { x: 750, y: 170, name: "New York", abbr: "NY" },
  "north-carolina": { x: 660, y: 320, name: "North Carolina", abbr: "NC" },
  "north-dakota": { x: 420, y: 120, name: "North Dakota", abbr: "ND" },
  "ohio": { x: 640, y: 240, name: "Ohio", abbr: "OH" },
  "oklahoma": { x: 430, y: 340, name: "Oklahoma", abbr: "OK" },
  "oregon": { x: 70, y: 200, name: "Oregon", abbr: "OR" },
  "pennsylvania": { x: 730, y: 210, name: "Pennsylvania", abbr: "PA" },
  "rhode-island": { x: 810, y: 190, name: "Rhode Island", abbr: "RI" },
  "south-carolina": { x: 640, y: 350, name: "South Carolina", abbr: "SC" },
  "south-dakota": { x: 420, y: 170, name: "South Dakota", abbr: "SD" },
  "tennessee": { x: 580, y: 320, name: "Tennessee", abbr: "TN" },
  "texas": { x: 380, y: 420, name: "Texas", abbr: "TX" },
  "utah": { x: 220, y: 300, name: "Utah", abbr: "UT" },
  "vermont": { x: 780, y: 140, name: "Vermont", abbr: "VT" },
  "virginia": { x: 710, y: 270, name: "Virginia", abbr: "VA" },
  "washington": { x: 70, y: 120, name: "Washington", abbr: "WA" },
  "west-virginia": { x: 670, y: 260, name: "West Virginia", abbr: "WV" },
  "wisconsin": { x: 560, y: 180, name: "Wisconsin", abbr: "WI" },
  "wyoming": { x: 250, y: 180, name: "Wyoming", abbr: "WY" },
};

// Color scale for combined rate (0% to 10%+)
function getRateColor(rate: number): string {
  if (rate === 0) return "#e8f5e9"; // green-50
  if (rate < 0.02) return "#c8e6c9"; // green-100
  if (rate < 0.04) return "#a5d6a7"; // green-200
  if (rate < 0.06) return "#81c784"; // green-300
  if (rate < 0.08) return "#ffcc80"; // amber-200
  if (rate < 0.10) return "#ffb74d"; // amber-300
  return "#ef6c00"; // amber-800
}

export function USMap({ onStateClick, highlightedState }: USMapProps) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const handleMouseEnter = (slug: string) => {
    setHoveredState(slug);
  };

  const handleMouseLeave = () => {
    setHoveredState(null);
  };

  const handleClick = (slug: string) => {
    if (onStateClick) onStateClick(slug);
  };

  return (
    <div className="relative">
      <svg
        viewBox="0 0 850 550"
        className="w-full max-w-4xl mx-auto"
        role="img"
        aria-label="US sales tax rates by state"
      >
        {/* Background rectangles for states (simplified as circles for demo) */}
        {usStates.map((state) => {
          const coords = stateCoords[state.slug];
          if (!coords) return null;

          const isHighlighted = highlightedState === state.slug;
          const isHovered = hoveredState === state.slug;
          const color = getRateColor(state.combinedRate);

          return (
            <g key={state.slug}>
              <circle
                cx={coords.x}
                cy={coords.y}
                r={isHovered || isHighlighted ? 14 : 10}
                fill={color}
                stroke={isHighlighted ? "#ef6c00" : isHovered ? "#f57c00" : "#ddd"}
                strokeWidth={isHighlighted || isHovered ? 3 : 1.5}
                onMouseEnter={() => handleMouseEnter(state.slug)}
                onMouseLeave={handleMouseLeave}
                onClick={() => handleClick(state.slug)}
                style={{ cursor: onStateClick ? "pointer" : "default", transition: "all 0.2s" }}
              />
              <text
                x={coords.x}
                y={coords.y + 4}
                textAnchor="middle"
                fontSize="7"
                fontWeight={isHighlighted || isHovered ? "bold" : "normal"}
                fill="#333"
                pointerEvents="none"
              >
                {coords.abbr}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
        <span className="font-medium">Combined Rate:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0) }} />
          <span>0%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.015) }} />
          <span>{'<2%'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.03) }} />
          <span>2-4%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.05) }} />
          <span>4-6%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.07) }} />
          <span>6-8%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.09) }} />
          <span>8-10%</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded" style={{ backgroundColor: getRateColor(0.11) }} />
          <span>{'>10%'}</span>
        </div>
      </div>

      {/* Tooltip */}
      {hoveredState && (
        <StateTooltip
          stateSlug={hoveredState}
          onClose={() => setHoveredState(null)}
        />
      )}
      {highlightedState && !hoveredState && (
        <StateTooltip
          stateSlug={highlightedState}
          onClose={() => {}}
        />
      )}
    </div>
  );
}

function StateTooltip({ stateSlug, onClose }: { stateSlug: string; onClose: () => void }) {
  const state = usStates.find((s) => s.slug === stateSlug);
  if (!state) return null;

  const coords = stateCoords[stateSlug];

  return (
    <div
      className="fixed z-50 bg-card border border-card-border rounded-lg shadow-lg p-3 min-w-[180px] pointer-events-none"
      style={{
        left: coords ? coords.x + 20 : 100,
        top: coords ? coords.y - 60 : 100,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-foreground">{state.name} ({state.abbreviation})</h4>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-sm">×</button>
      </div>
      <dl className="space-y-1 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">State Rate:</dt>
          <dd className="font-medium">{formatPercent(state.stateTaxRate)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Avg Local Rate:</dt>
          <dd className="font-medium">{formatPercent(state.avgLocalRate)}</dd>
        </div>
        <div className="flex justify-between border-t border-border pt-1">
          <dt className="text-muted-foreground">Combined Rate:</dt>
          <dd className="font-bold text-primary">{formatPercent(state.combinedRate)}</dd>
        </div>
      </dl>
      <a
        href={`/tax/sales-tax/${state.slug}`}
        className="mt-2 block text-center text-xs text-primary hover:underline"
      >
        View Details
      </a>
    </div>
  );
}