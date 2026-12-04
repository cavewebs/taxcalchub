"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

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

const megaMenus = {
  salary: (
    <>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Core Calculators</div>
        <div className="mega-menu-grid">
          <Link href="/salary/salary-after-tax" className="mega-menu-link">Salary After Tax</Link>
          <Link href="/salary/take-home-pay" className="mega-menu-link">Monthly Take-Home Pay</Link>
          <Link href="/salary/salary-to-hourly" className="mega-menu-link">Salary to Hourly</Link>
          <Link href="/salary/salary-after-tax" className="mega-menu-link mega-menu-link-all">View all 18 countries →</Link>
        </div>
      </div>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Popular Countries</div>
        <div className="mega-menu-grid">
          {salaryCountries.slice(0, 8).map((c) => (
            <Link key={c.href} href={c.href} className="mega-menu-link">{c.name}</Link>
          ))}
        </div>
      </div>
    </>
  ),
  tax: (
    <>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Core Calculators</div>
        <div className="mega-menu-grid">
          <Link href="/tax/vat-calculator" className="mega-menu-link">VAT Calculator</Link>
          <Link href="/tax/vat-rates" className="mega-menu-link">VAT Rates by Country</Link>
          <Link href="/tax/sales-tax" className="mega-menu-link">US Sales Tax Calculator</Link>
        </div>
      </div>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Popular VAT Countries</div>
        <div className="mega-menu-grid">
          {vatCountries.map((c) => (
            <Link key={c.href} href={c.href} className="mega-menu-link">{c.name}</Link>
          ))}
        </div>
      </div>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Popular US States</div>
        <div className="mega-menu-grid">
          {usStates.map((s) => (
            <Link key={s.href} href={s.href} className="mega-menu-link">{s.name}</Link>
          ))}
          <Link href="/tax/sales-tax" className="mega-menu-link mega-menu-link-all">View all 50 states + DC →</Link>
        </div>
      </div>
    </>
  ),
  freelance: (
    <>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Calculators</div>
        <div className="mega-menu-grid">
          <Link href="/freelance/freelance-rate-calculator" className="mega-menu-link">Freelance Rate Calculator</Link>
          <Link href="/freelance/freelance-rate" className="mega-menu-link">Rates by Role</Link>
          <Link href="/freelance/day-rate-to-salary" className="mega-menu-link">Day Rate to Salary</Link>
          <Link href="/freelance/hourly-to-annual" className="mega-menu-link">Hourly to Annual</Link>
          <Link href="/freelance/freelance-rate-calculator" className="mega-menu-link mega-menu-link-all">Open calculator →</Link>
        </div>
      </div>
    </>
  ),
  compare: (
    <>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Comparison Tools</div>
        <div className="mega-menu-grid">
          <Link href="/compare/vat-rates" className="mega-menu-link">VAT Rates Comparison</Link>
          <Link href="/compare/us-sales-tax" className="mega-menu-link">US Sales Tax Comparison</Link>
          <Link href="/compare/vat-rates" className="mega-menu-link mega-menu-link-all">Open VAT compare →</Link>
        </div>
      </div>
    </>
  ),
  guides: (
    <>
      <div className="mega-menu-section">
        <div className="mega-menu-title">Tax Guides</div>
        <div className="mega-menu-grid">
          <Link href="/salary/salary-after-tax/germany/guide" className="mega-menu-link">Tax Guides Hub</Link>
          <Link href="/salary/salary-after-tax/us/guide" className="mega-menu-link">US Tax Guide</Link>
          <Link href="/salary/salary-after-tax/uk/guide" className="mega-menu-link">UK Tax Guide</Link>
          <Link href="/salary/salary-after-tax/canada/guide" className="mega-menu-link">Canada Tax Guide</Link>
          <Link href="/salary/salary-after-tax/australia/guide" className="mega-menu-link">Australia Tax Guide</Link>
          <Link href="/salary/salary-after-tax/germany/guide" className="mega-menu-link mega-menu-link-all">Browse all 43 guides →</Link>
        </div>
      </div>
    </>
  ),
};

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [brandWeight, setBrandWeight] = useState(600);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const weightSliderRef = useRef<HTMLInputElement>(null);
  const [showSlider, setShowSlider] = useState(false);

  // Handle weight slider
  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    setBrandWeight(value);
  };

  // Keyboard navigation for mega menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setShowSlider(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems = [
    { key: "salary", label: "Salary" },
    { key: "tax", label: "Tax" },
    { key: "freelance", label: "Freelance" },
    { key: "compare", label: "Compare" },
    { key: "guides", label: "Guides" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#d4d4d4]">
      <div className="mx-auto max-w-[1200px] px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Brand with Weight Slider */}
          <Link
            ref={brandRef}
            href="/"
            className="brand group relative flex items-center gap-4 text-[#111] no-underline focus-visible:outline-none"
            aria-label="TaxCalcBase home"
            onMouseEnter={() => setShowSlider(true)}
            onMouseLeave={() => setShowSlider(false)}
            onFocus={() => setShowSlider(true)}
            onBlur={() => setShowSlider(false)}
          >
            <span
              className="brand-mark text-[28px] font-semibold tracking-[-0.02em] transition-[font-variation-settings] duration-100"
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontVariationSettings: `'wght' ${brandWeight}` }}
            >
              TaxCalcBase
            </span>
            <span className="brand-tagline text-[11px] font-normal text-[#6b7280] uppercase tracking-[0.08em] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">
              Free Financial Calculators
            </span>

            {/* Weight Axis Slider */}
            <div
              className="weight-slider absolute bottom-[-36px] left-0 right-0 flex items-center gap-3 px-0 py-2 opacity-0 pointer-events-none transition-[opacity,transform] duration-200 translate-y-1 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0"
              aria-label="Adjust brand weight"
            >
              <label htmlFor="weightRange" className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#6b7280] whitespace-nowrap">
                Weight
              </label>
              <input
                ref={weightSliderRef}
                type="range"
                id="weightRange"
                min="300"
                max="700"
                step="100"
                value={brandWeight}
                onChange={handleWeightChange}
                className="weight-slider-input flex-1 max-w-[160px] h-[4px] appearance-none bg-[#e5e5e5] rounded-[2px] outline-none"
                aria-label="Font weight axis"
              />
              <span className="weight-value font-mono text-[11px] font-semibold text-[#166534] min-w-[36px] text-right">
                {brandWeight}
              </span>
            </div>
          </Link>

          {/* Navigation Triggers */}
          <nav className="nav-triggers flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {navItems.map(({ key, label }) => (
              <div
                key={key}
                className="relative"
                onMouseEnter={() => setOpenMenu(key)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  className="nav-trigger relative flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#111] bg-transparent border-none rounded-[8px] cursor-pointer transition-[color,background] duration-150 focus-visible:outline-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2"
                  aria-haspopup="true"
                  aria-expanded={openMenu === key}
                  aria-controls={`mega-${key}`}
                  id={`trigger-${key}`}
                  onFocus={() => setOpenMenu(key)}
                  onBlur={() => setTimeout(() => setOpenMenu(null), 100)}
                >
                  {label}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-4 h-4 stroke-current flex-shrink-0 transition-transform duration-200"
                    aria-hidden="true"
                    style={{ transform: openMenu === key ? "rotate(180deg)" : "rotate(0deg)" }}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {/* Mega Menu Dropdown */}
                {openMenu === key && (
                  <div
                    id={`mega-${key}`}
                    className="mega-menu absolute top-full left-0 mt-2 min-w-[280px] max-w-[480px] bg-white border border-[#e5e5e5] rounded-[12px] shadow-[0_4px_24px_rgba(0,0,0,0.08)] p-4 z-[100]"
                    role="menu"
                    aria-label={`${label} calculators`}
                    onMouseEnter={() => setOpenMenu(key)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    {megaMenus[key as keyof typeof megaMenus]}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn hidden lg:flex items-center justify-center w-11 h-11 bg-transparent border border-[#e5e5e5] rounded-[8px] cursor-pointer hover:bg-white focus-visible:outline-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label="Open menu"
              aria-expanded="false"
              aria-controls="mobile-menu"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-[#111]" aria-hidden="true">
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          </nav>
        </div>
      </div>

      <style jsx>{`
        .mega-menu-section {
          margin-bottom: 16px;
        }
        .mega-menu-section:last-child {
          margin-bottom: 0;
        }
        .mega-menu-title {
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #6b7280;
          margin-bottom: 8px;
          padding-bottom: 8px;
          border-bottom: 1px solid #d4d4d4;
        }
        .mega-menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 4px;
        }
        .mega-menu-link {
          display: block;
          padding: 8px 12px;
          font-size: 13px;
          font-weight: 400;
          color: #111;
          text-decoration: none;
          border-radius: 6px;
          transition: color 0.15s, background 0.15s, padding-left 0.15s;
        }
        .mega-menu-link:hover,
        .mega-menu-link:focus {
          color: #166534;
          background: rgba(22, 101, 52, 0.08);
          padding-left: 16px;
          outline: none;
        }
        .mega-menu-link:focus-visible {
          outline: 2px solid #166534;
          outline-offset: 2px;
        }
        .mega-menu-link-all {
          grid-column: 1 / -1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px;
          font-weight: 600;
          color: #166534;
          background: rgba(22, 101, 52, 0.08);
          border-radius: 8px;
          margin-top: 4px;
          border: 1px solid #166534;
          transition: background 0.15s, color 0.15s;
        }
        .mega-menu-link-all:hover,
        .mega-menu-link-all:focus {
          color: white;
          background: #166534;
          padding-left: 12px;
        }
        /* Custom weight slider thumb */
        .weight-slider-input {
          -webkit-appearance: none;
          appearance: none;
        }
        .weight-slider-input::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #166534;
          cursor: pointer;
          border: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          box-shadow: 0 2px 4px rgba(22, 101, 52, 0.3);
        }
        .weight-slider-input::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 8px rgba(22, 101, 52, 0.4);
        }
        .weight-slider-input::-webkit-slider-thumb:active {
          transform: scale(1.1);
        }
        .weight-slider-input::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #166534;
          cursor: pointer;
          border: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          box-shadow: 0 2px 4px rgba(22, 101, 52, 0.3);
        }
        .weight-slider-input::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 8px rgba(22, 101, 52, 0.4);
        }
        .weight-slider-input::-moz-range-thumb:active {
          transform: scale(1.1);
        }
        .weight-slider-input:focus-visible {
          outline: 2px solid #166534;
          outline-offset: 4px;
          border-radius: 4px;
        }

        @media (max-width: 1024px) {
          .mobile-menu-btn {
            display: flex !important;
          }
          .nav-triggers .nav-trigger {
            display: none;
          }
          .weight-slider {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}