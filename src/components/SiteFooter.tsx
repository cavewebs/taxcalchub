"use client";

import Link from "next/link";

const salaryCountries = [
  { name: "United States", href: "/salary/salary-after-tax/us" },
  { name: "United Kingdom", href: "/salary/salary-after-tax/uk" },
  { name: "Canada", href: "/salary/salary-after-tax/canada" },
  { name: "Australia", href: "/salary/salary-after-tax/australia" },
  { name: "Germany", href: "/salary/salary-after-tax/germany" },
  { name: "France", href: "/salary/salary-after-tax/france" },
  { name: "Brazil", href: "/salary/salary-after-tax/brazil" },
  { name: "Mexico", href: "/salary/salary-after-tax/mexico" },
  { name: "Japan", href: "/salary/salary-after-tax/japan" },
  { name: "Poland", href: "/salary/salary-after-tax/poland" },
  { name: "Switzerland", href: "/salary/salary-after-tax/switzerland" },
];

const vatCountries = [
  { name: "United Kingdom", href: "/tax/vat-rates/uk" },
  { name: "Germany", href: "/tax/vat-rates/germany" },
  { name: "France", href: "/tax/vat-rates/france" },
  { name: "Canada", href: "/tax/vat-rates/canada" },
  { name: "Australia", href: "/tax/vat-rates/australia" },
];

const usStates = [
  { name: "California", href: "/tax/sales-tax/california" },
  { name: "Texas", href: "/tax/sales-tax/texas" },
  { name: "New York", href: "/tax/sales-tax/new-york" },
  { name: "Florida", href: "/tax/sales-tax/florida" },
  { name: "Illinois", href: "/tax/sales-tax/illinois" },
];

const plates = [
  {
    label: "Salary Calculators",
    count: "3 tools · 18 countries",
    links: [
      { name: "Salary After Tax", href: "/salary/salary-after-tax" },
      { name: "Monthly Take-Home Pay", href: "/salary/take-home-pay" },
      { name: "Salary to Hourly", href: "/salary/salary-to-hourly" },
      { name: "View all 18 countries →", href: "/salary/salary-after-tax", all: true },
    ],
  },
  {
    label: "Tax Calculators",
    count: "3 tools · 26 VAT · 51 states",
    links: [
      { name: "VAT Calculator", href: "/tax/vat-calculator" },
      { name: "VAT Rates by Country", href: "/tax/vat-rates" },
      { name: "US Sales Tax Calculator", href: "/tax/sales-tax" },
      { name: "View all 50 states + DC →", href: "/tax/sales-tax", all: true },
    ],
  },
  {
    label: "Freelance Calculators",
    count: "4 tools · 16 roles",
    links: [
      { name: "Freelance Rate Calculator", href: "/freelance/freelance-rate-calculator" },
      { name: "Rates by Role", href: "/freelance/freelance-rate" },
      { name: "Day Rate to Salary", href: "/freelance/day-rate-to-salary" },
      { name: "Hourly to Annual", href: "/freelance/hourly-to-annual" },
      { name: "Open calculator →", href: "/freelance/freelance-rate-calculator", all: true },
    ],
  },
  {
    label: "Compare & Guides",
    count: "2 compare · 43 guides",
    links: [
      { name: "VAT Rates Comparison", href: "/compare/vat-rates" },
      { name: "US Sales Tax Comparison", href: "/compare/us-sales-tax" },
      { name: "Tax Guides Hub", href: "/salary/salary-after-tax/germany/guide" },
      { name: "All salary calculators →", href: "/salary/salary-after-tax", all: true },
    ],
  },
];

const tokens = [
  { label: "Salary", href: "#salary" },
  { label: "Tax", href: "#tax" },
  { label: "Freelance", href: "#freelance" },
  { label: "Compare", href: "#compare" },
  { label: "Guides", href: "#guides" },
  { label: "United States", href: "/salary/salary-after-tax/us" },
  { label: "United Kingdom", href: "/salary/salary-after-tax/uk" },
  { label: "Canada", href: "/salary/salary-after-tax/canada" },
  { label: "Australia", href: "/salary/salary-after-tax/australia" },
  { label: "Germany", href: "/salary/salary-after-tax/germany" },
  { label: "UK VAT", href: "/tax/vat-rates/uk" },
  { label: "Germany VAT", href: "/tax/vat-rates/germany" },
  { label: "California", href: "/tax/sales-tax/california" },
  { label: "Texas", href: "/tax/sales-tax/texas" },
  { label: "New York", href: "/tax/sales-tax/new-york" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#f5f4f6] border-t border-[#d4d4d4]">
      {/* Registration Marks - TL/BR diagonal only */}
      <div className="registration-marks pointer-events-none absolute inset-0 -inset-[8px] hidden lg:block" aria-hidden="true">
        <div className="reg-mark tl absolute w-4 h-4 border border-[#d4d4d4] rounded-tl-[8px] -top-4 -left-4" />
        <div className="reg-mark br absolute w-4 h-4 border border-[#d4d4d4] rounded-br-[8px] -bottom-4 -right-4" />
      </div>

      <div className="footer-inner relative mx-auto max-w-[1200px] px-6 py-12">
        {/* Plate Grid - Flexible wrap */}
        <div className="plate-grid flex flex-col md:flex-row flex-wrap gap-4 mb-12" role="list" aria-label="Navigation plates">
          {plates.map((plate, index) => (
            <article key={index} className="plate relative flex-1 min-w-[280px] bg-white border border-[#e5e5e5] rounded-[4px] p-6 overflow-hidden" role="listitem">
              {/* Plate corners */}
              <div className="plate-corners absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="plate-corner tl absolute w-2 h-2 border border-[#d4d4d4] rounded-tl-[2px] -top-[1px] -left-[1px]" />
                <div className="plate-corner tr absolute w-2 h-2 border border-[#d4d4d4] rounded-tr-[2px] -top-[1px] -right-[1px]" />
                <div className="plate-corner bl absolute w-2 h-2 border border-[#d4d4d4] rounded-bl-[2px] -bottom-[1px] -left-[1px]" />
                <div className="plate-corner br absolute w-2 h-2 border border-[#d4d4d4] rounded-br-[2px] -bottom-[1px] -right-[1px]" />
              </div>

              <header className="plate-header flex items-center justify-between mb-4 pb-3 border-b border-[#d4d4d4]">
                <h3 className="plate-label flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#16181a]">
                  <span className="w-[6px] h-[6px] bg-[#5a5ec0] rounded-[1px] flex-shrink-0" aria-hidden="true" />
                  {plate.label}
                </h3>
                <span className="plate-count font-mono text-[11px] text-[#374151]">{plate.count}</span>
              </header>

              <nav className="plate-links flex flex-col gap-[4px]">
                {plate.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    href={link.href}
                    className={`plate-link text-[13px] font-normal transition-[color,padding-left] duration-150 ${
                      link.all
                        ? "mt-1 pt-3 border-t border-[#d4d4d4] font-semibold text-[#5a5ec0] text-[11px]"
                        : "text-[#16181a]"
                    }`}
                    onMouseEnter={(e) => {
                      if (!link.all) e.currentTarget.style.paddingLeft = "6px";
                    }}
                    onMouseLeave={(e) => {
                      if (!link.all) e.currentTarget.style.paddingLeft = "0";
                    }}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </article>
          ))}
        </div>

        {/* Reference Strip - Live metadata */}
        <div className="reference-strip flex flex-wrap items-center gap-x-8 gap-y-4 py-4 border-y border-[#d4d4d4] mb-4 font-mono text-[11px]" role="contentinfo" aria-label="Data reference">
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Countries:</span>
            <span className="ref-value text-[#16181a]">18</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">VAT Rates:</span>
            <span className="ref-value text-[#16181a]">26</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">US States:</span>
            <span className="ref-value text-[#16181a]">51</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Provinces:</span>
            <span className="ref-value text-[#16181a]">13</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Roles:</span>
            <span className="ref-value text-[#16181a]">16</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Guides:</span>
            <span className="ref-value text-[#16181a]">43</span>
          </div>
          <div className="ref-item flex items-center gap-2">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Updated:</span>
            <span className="ref-value text-[#16181a]">Jan 2025</span>
          </div>
          <div className="ref-item flex items-center gap-2 max-w-[240px] overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="ref-dot w-[5px] h-[5px] bg-[#5a5ec0] rounded-full flex-shrink-0" aria-hidden="true" />
            <span className="ref-label font-medium text-[#16181a]">Sources:</span>
            <span className="ref-value text-[#374151]">IRS, GOV.UK, CRA, ATO, BZSt, PwC, Tax Foundation...</span>
          </div>
        </div>

        {/* Token Bar - Sticky bottom, horizontal scroll on mobile */}
        <nav className="token-bar sticky bottom-0 left-0 right-0 bg-white border-t border-[#d4d4d4] px-6 py-3 flex items-center gap-2 z-[10] max-w-[1200px] mx-auto overflow-x-auto -webkit-overflow-scrolling-touch scroll-snap-x" role="navigation" aria-label="Quick jump tokens">
          {tokens.map((token, index) => (
            <Link
              key={index}
              href={token.href}
              className="token font-mono text-[11px] font-medium text-[#16181a] no-underline px-3 py-1.5 bg-[#f5f4f6] border border-[#e5e5e5] rounded-full transition-[color,border-color,background] duration-150 whitespace-nowrap scroll-snap-start hover:text-[#5a5ec0] hover:border-[#5a5ec0] hover:bg-white focus:outline-none focus-visible:outline-[2px] focus-visible:outline-[#5a5ec0] focus-visible:outline-offset-2"
            >
              {token.label}
            </Link>
          ))}
        </nav>

        {/* Periwinkle Stamp - Top right */}
        <div className="stamp absolute top-6 right-6 w-12 h-12 flex items-center justify-center pointer-events-none hidden lg:block" aria-hidden="true" style={{ animation: "stamp-rotate 30s linear infinite" }}>
          <div className="stamp-inner w-10 h-10 border-2 border-[#5a5ec0] rounded-full flex items-center justify-center font-sans text-[9px] font-bold text-[#5a5ec0] uppercase tracking-[0.05em]">
            TCB
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom pt-4 border-t border-[#d4d4d4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4" style={{ position: "relative", zIndex: 2 }}>
          <p className="copyright font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#374151]">
            TaxCalcBase &copy; {year}
          </p>
          <nav className="legal-links flex gap-6" aria-label="Legal">
            <Link href="/privacy" className="legal-link font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#4b5563] no-underline hover:text-[#16181a] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="legal-link font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#4b5563] no-underline hover:text-[#16181a] transition-colors">
              Terms
            </Link>
          </nav>
        </div>
      </div>

      <style jsx>{`
        @keyframes stamp-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </footer>
  );
}