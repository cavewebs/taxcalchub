"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { countries } from "@/data/countries";
import { vatRates } from "@/data/vat-rates";
import { usStates } from "@/data/us-states";
import { searchSite, siteStats, type SiteEntry } from "@/lib/site-index";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { clusterForPath } from "@/data/locale-routes";

interface NavLink {
  name: string;
  href: string;
  note?: string;
}

interface NavSection {
  label: string;
  links: NavLink[];
}

interface NavItem {
  key: string;
  label: string;
  sections: NavSection[];
  all?: { label: string; href: string };
}

const viralStates = ["california", "texas", "new-york", "florida", "illinois", "washington"];

const navItems: NavItem[] = [
  {
    key: "salary",
    label: "Salary",
    sections: [
      {
        label: "Calculators",
        links: [
          { name: "Salary After Tax", href: "/salary/salary-after-tax" },
          { name: "Take-Home Pay", href: "/salary/take-home-pay" },
          { name: "Salary to Hourly", href: "/salary/salary-to-hourly" },
        ],
      },
      {
        label: "Popular countries",
        links: countries.slice(0, 8).map((country) => ({
          name: country.name,
          href: `/salary/salary-after-tax/${country.slug}`,
        })),
      },
    ],
    all: {
      label: `All ${siteStats.countries} countries`,
      href: "/salary/salary-after-tax",
    },
  },
  {
    key: "tax",
    label: "Tax",
    sections: [
      {
        label: "Calculators",
        links: [
          { name: "VAT Calculator", href: "/tax/vat-calculator" },
          { name: "VAT Rates by Country", href: "/tax/vat-rates" },
          { name: "US Sales Tax", href: "/tax/sales-tax" },
        ],
      },
      {
        label: "Popular VAT countries",
        links: vatRates.slice(0, 6).map((country) => ({
          name: country.name,
          href: `/tax/vat-rates/${country.slug}`,
          note: `${country.standardRate}%`,
        })),
      },
      {
        label: "Popular states",
        links: usStates
          .filter((state) => viralStates.includes(state.slug))
          .map((state) => ({
            name: state.name,
            href: `/tax/sales-tax/${state.slug}`,
            note: `${state.combinedRate}%`,
          })),
      },
    ],
    all: { label: `All ${siteStats.vatRates} VAT rates`, href: "/tax/vat-rates" },
  },
  {
    key: "freelance",
    label: "Freelance",
    sections: [
      {
        label: "Calculators",
        links: [
          { name: "Freelance Rate", href: "/freelance/freelance-rate-calculator" },
          { name: "Rates by Role", href: "/freelance/freelance-rate" },
          { name: "Day Rate to Salary", href: "/freelance/day-rate-to-salary" },
          { name: "Hourly to Annual", href: "/freelance/hourly-to-annual" },
        ],
      },
    ],
    all: { label: "All freelance tools", href: "/freelance" },
  },
  {
    key: "compare",
    label: "Compare",
    sections: [
      {
        label: "Take-home pay",
        links: [
          { name: "Compare take-home pay", href: "/compare/salary" },
          { name: "Alabama vs New York", href: "/compare/salary/alabama-new-york" },
          { name: "New York vs DC", href: "/compare/salary/new-york-dc" },
          { name: "Germany vs France", href: "/compare/salary/germany-france" },
          { name: "Germany vs UK", href: "/compare/salary/germany-uk" },
          { name: "UK vs France", href: "/compare/salary/uk-france" },
        ],
      },
      {
        label: "Other tables",
        links: [
          { name: "VAT Rates Comparison", href: "/compare/vat-rates" },
          { name: "US Sales Tax Comparison", href: "/compare/us-sales-tax" },
        ],
      },
    ],
    all: { label: "All comparisons", href: "/compare" },
  },
  {
    key: "guides",
    label: "Guides",
    sections: [
      {
        label: "Tax guides",
        links: [
          { name: "All guides", href: "/guides" },
          { name: "About and sources", href: "/about" },
          { name: "United States income tax", href: "/salary/salary-after-tax/us/guide" },
          { name: "United Kingdom income tax", href: "/salary/salary-after-tax/uk/guide" },
          { name: "Germany VAT", href: "/tax/vat-rates/germany/guide" },
        ],
      },
    ],
    all: { label: `All ${siteStats.guides} guides`, href: "/guides" },
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  // Desktop menu open/close state
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close desktop menu with a small delay so moving to dropdown items doesn't dismiss it
  function closeMenuWithDelay() {
    menuTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  }

  function clearMenuTimeout() {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
      menuTimeoutRef.current = null;
    }
  }
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [brandWeight, setBrandWeight] = useState(600);

  const navRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchSite(query), [query]);

  // Close overlays when a link is followed. A click listener on the header
  // covers desktop menus, the mobile drawer and the brand in one place.
  function onHeaderClick(event: React.MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("a")) {
      setOpenMenu(null);
      setMobileOpen(false);
      setSearchOpen(false);
    }
  }

  // Escape, "", and Cmd/Ctrl+K
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Click outside closes the desktop mega menu
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  // Keep page scroll still while an overlay is open
  useEffect(() => {
    const locked = mobileOpen || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (searchOpen && !dialog.open) {
      dialog.showModal();
      searchInputRef.current?.focus();
    } else if (!searchOpen && dialog.open) {
      dialog.close();
    }
  }, [searchOpen]);

  function openSearch() {
    setMobileOpen(false);
    setSearchOpen(true);
  }

  function goToResult(entry: SiteEntry) {
    setSearchOpen(false);
    setQuery("");
    router.push(entry.href);
  }

  function onSearchKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      goToResult(results[activeIndex]);
    }
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const localeCluster = clusterForPath(pathname || "/");

  return (
    <header
      onClick={onHeaderClick}
      className="sticky top-0 z-50 border-b border-hairline bg-paper"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-6">
        {/* Brand + variable-weight instrument */}
        <div className="group relative flex items-center gap-3">
          <Link
            href="/"
            aria-label="Tax Calculator Base home"
            className="flex items-baseline gap-3 rounded-[4px]"
          >
            <span
              className="text-[26px] font-semibold leading-none tracking-[-0.02em] text-ink transition-[font-variation-settings] duration-100 sm:text-[28px]"
              style={{
                fontFamily: "var(--font-space-grotesk), sans-serif",
                fontVariationSettings: `'wght' ${brandWeight}`,
              }}
            >
              Tax Calculator Base
            </span>
            <span className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 xl:inline">
              Free financial calculators
            </span>
          </Link>

          <div className="pointer-events-none absolute left-0 top-full w-[220px] translate-y-1 pt-3 opacity-0 transition-[opacity,transform] duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-hover:opacity-100">
            <div className="flex items-center gap-3 border border-hairline bg-card px-3 py-2">
              <label
                htmlFor="brand-weight"
                className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground"
              >
                Weight
              </label>
              <input
                id="brand-weight"
                type="range"
                min="300"
                max="700"
                step="100"
                value={brandWeight}
                onChange={(event) => setBrandWeight(parseInt(event.target.value, 10))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#e5e5e5] accent-[#166534]"
                aria-label="Wordmark weight axis"
              />
              <span className="w-9 text-right font-mono text-[11px] font-semibold text-primary tnum">
                {brandWeight}
              </span>
            </div>
          </div>
        </div>

        {/* Desktop navigation */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <div
              key={item.key}
              className="relative"
              onMouseEnter={() => {
                clearMenuTimeout();
                setOpenMenu(item.key);
              }}
              onMouseLeave={closeMenuWithDelay}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setOpenMenu(null);
                }
              }}
            >
              <button
                type="button"
                id={`trigger-${item.key}`}
                aria-haspopup="true"
                aria-expanded={openMenu === item.key}
                aria-controls={`mega-${item.key}`}
                onClick={() => setOpenMenu(openMenu === item.key ? null : item.key)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setOpenMenu(item.key);
                    requestAnimationFrame(() => {
                      document
                        .querySelector<HTMLAnchorElement>(`#mega-${item.key} a`)
                        ?.focus();
                    });
                  }
                }}
                className={`flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-sm font-medium transition-colors duration-150 hover:bg-[rgba(22,101,52,0.06)] ${
                  isActive(`/${item.key}`) ? "text-primary" : "text-ink"
                }`}
              >
                {item.label}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3.5 w-3.5 transition-transform duration-200"
                  style={{ transform: openMenu === item.key ? "rotate(180deg)" : "none" }}
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {openMenu === item.key && (
                <div
                  id={`mega-${item.key}`}
                  className="absolute left-0 z-[60] mt-2 w-[min(560px,calc(100vw-3rem))] border border-[#e5e5e5] bg-card p-4 shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
                  style={{ borderRadius: 8, top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }}
                >
                  <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
                    {item.sections.map((section) => (
                      <div key={section.label}>
                        <p className="mb-2 border-b border-hairline pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {section.label}
                        </p>
                        <ul className="space-y-0.5">
                          {section.links.map((link) => (
                            <li key={link.href + link.name}>
                              <Link
                                href={link.href}
                                className="group/link flex items-baseline justify-between gap-2 rounded-[6px] px-2 py-1.5 text-[13px] text-ink transition-[color,background,padding] duration-150 hover:bg-[rgba(22,101,52,0.08)] hover:pl-3 hover:text-primary"
                              >
                                <span>{link.name}</span>
                                {link.note && (
                                  <span className="font-mono text-[10px] text-muted-foreground tnum">
                                    {link.note}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {item.all && (
                    <Link
                      href={item.all.href}
                      className="mt-4 flex items-center justify-center gap-2 border border-primary bg-[rgba(22,101,52,0.08)] px-3 py-2 text-[13px] font-semibold text-primary transition-colors duration-150 hover:bg-primary hover:text-white"
                      style={{ borderRadius: 4 }}
                    >
                      {item.all.label}
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              )}
            </div>
          ))}

          {localeCluster ? <LocaleSwitcher locale="en" path={pathname || "/"} /> : null}

          <button
            type="button"
            onClick={openSearch}
            className="ml-2 flex items-center gap-2 rounded-[8px] border border-[#e5e5e5] px-2.5 py-2 text-[13px] text-muted-foreground transition-colors duration-150 hover:border-[#d4d4d4] hover:text-ink"
            aria-label="Search calculators and pages"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden border border-hairline px-1 font-mono text-[10px] xl:inline">⌘K</kbd>
          </button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {localeCluster ? <LocaleSwitcher locale="en" path={pathname || "/"} /> : null}
          <button
            type="button"
            onClick={openSearch}
            className="flex h-11 w-11 items-center justify-center border border-[#e5e5e5] text-ink"
            style={{ borderRadius: 4 }}
            aria-label="Search calculators and pages"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center border border-[#e5e5e5] text-ink"
            style={{ borderRadius: 4 }}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[70] flex flex-col bg-paper lg:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-6">
            <span
              className="text-[26px] font-semibold tracking-[-0.02em] text-ink"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              TaxCalcBase
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-11 w-11 items-center justify-center border border-[#e5e5e5] text-ink"
              style={{ borderRadius: 4 }}
              aria-label="Close menu"
              autoFocus
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 pb-16">
            <button
              type="button"
              onClick={openSearch}
              className="mt-4 flex w-full items-center gap-3 border border-[#e5e5e5] bg-card px-4 py-3 text-left text-sm text-muted-foreground"
              style={{ borderRadius: 4 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              Search calculators, countries, guides
            </button>

            {navItems.map((item) => (
              <details
                key={item.key}
                open={pathname.startsWith(`/${item.key}`)}
                className="group border-b border-hairline"
                style={{ maxHeight: "none" }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink">
                  {item.label}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="pb-4">
                  {item.sections.map((section) => (
                    <div key={section.label} className="mb-4 last:mb-0">
                      <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                        {section.label}
                      </p>
                      <ul>
                        {section.links.map((link) => (
                          <li key={link.href + link.name}>
                            <Link
                              href={link.href}
                              className="flex items-baseline justify-between gap-2 py-2 text-[15px] text-ink"
                            >
                              <span>{link.name}</span>
                              {link.note && (
                                <span className="font-mono text-[11px] text-muted-foreground tnum">
                                  {link.note}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  {item.all && (
                    <Link
                      href={item.all.href}
                      className="inline-flex items-center gap-2 border border-primary px-3 py-2 text-[13px] font-semibold text-primary"
                      style={{ borderRadius: 4 }}
                    >
                      {item.all.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </details>
            ))}

            <div className="mt-6 grid grid-cols-2 gap-2">
              <Link href="/salary/salary-after-tax" className="border border-[#e5e5e5] bg-card px-3 py-3 text-sm">
                Salary after tax
              </Link>
              <Link href="/tax/vat-rates" className="border border-[#e5e5e5] bg-card px-3 py-3 text-sm">
                VAT rates
              </Link>
              <Link href="/tax/sales-tax" className="border border-[#e5e5e5] bg-card px-3 py-3 text-sm">
                US sales tax
              </Link>
              <Link href="/freelance/freelance-rate" className="border border-[#e5e5e5] bg-card px-3 py-3 text-sm">
                Freelance rates
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <dialog
        ref={dialogRef}
        onClose={() => setSearchOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSearchOpen(false);
        }}
        className="m-auto flex max-h-[min(640px,calc(100vh-4rem))] w-[min(640px,calc(100vw-2rem))] max-w-none flex-col border border-[#d4d4d4] bg-card p-0 text-ink backdrop:bg-[rgba(17,17,17,0.35)]"
        style={{ borderRadius: 6 }}
        aria-label="Search TaxCalcBase"
      >
        <div className="flex shrink-0 items-center gap-3 border-b border-hairline px-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={searchInputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onSearchKeyDown}
            type="search"
            placeholder="Search a calculator, country, state or role"
            className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
            aria-label="Search query"
            autoComplete="off"
          />
          <kbd className="hidden shrink-0 border border-hairline px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
            ESC
          </kbd>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              Nothing matched “{query}”. Try a country, a tax, or a role.
            </p>
          ) : (
            results.map((entry, index) => (
              <Link
                key={entry.href + entry.title}
                href={entry.href}
                onClick={() => setSearchOpen(false)}
                onMouseEnter={() => setActiveIndex(index)}
                role="option"
                aria-selected={index === activeIndex}
                className={`flex flex-col gap-0.5 px-3 py-2.5 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 ${
                  index === activeIndex ? "bg-[rgba(22,101,52,0.08)] text-primary" : "text-ink"
                }`}
                style={{ borderRadius: 4 }}
              >
                <span className="min-w-0">{entry.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground sm:shrink-0">
                  {entry.group}
                  {entry.note ? ` · ${entry.note}` : ""}
                </span>
              </Link>
            ))
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-hairline px-4 py-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
          <span>↑ ↓ to move · Enter to open</span>
          <span className="hidden sm:inline">{siteStats.calculators} tools · {siteStats.countries} countries · {siteStats.guides} guides</span>
        </div>
      </dialog>
    </header>
  );
}
