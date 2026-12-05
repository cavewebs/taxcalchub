# TaxCalcHub

TaxCalcHub is a static Next.js site of salary, VAT, sales-tax, and freelance calculators. The running app currently brands itself as TaxCalcBase. Calculations run in the browser. There is no login and no backend API.

The numbers in this repo are estimates. Several country models are simplified (see comments in `src/data/countries.ts`). Check rates against official sources before you rely on them. This is not tax, financial, or legal advice.

## Calculators

### Salary (`/salary`)

- **Salary after tax** (`/salary/salary-after-tax`, plus `/salary/salary-after-tax/[country]`). Net pay after income tax and social-security style deductions for a chosen country.
- **Take-home pay** (`/salary/take-home-pay`). The same tax model, split into weekly, bi-weekly, and monthly amounts.
- **Salary to hourly** (`/salary/salary-to-hourly`). Annual salary to hourly, daily, weekly, and monthly figures. Defaults: 40 hours/week, 52 weeks/year.

Countries in `src/data/countries.ts`:

| Country | What the data models |
| --- | --- |
| United States | 2026 federal brackets, single filer. State wage tax is added on `/salary/salary-after-tax/us/[state]` using 2025 Tax Foundation tables. |
| United Kingdom | 2026-27 income tax and employee National Insurance (England, Wales, Northern Ireland). |
| Canada | 2026 federal tax, CPP, and EI. Provincial tax is added when you pick a province or territory. |
| Australia | 2026-27 resident rates (15% first taxable band). Medicare levy at a flat 2%; low-income exemption omitted. |
| Germany | 2026. The real progressive formula is replaced with average marginal rates per zone. |
| France | 2026 barème (2025 income). Social contributions are simplified. |
| Ireland | 2026. Personal allowance is approximated from tax credits. |
| Netherlands | 2026 Box 1. Social insurance is baked into the tax brackets. |
| Spain | 2026 national IRPF withholding scale. No regional IRPF. |
| Italy | 2026 IRPEF and INPS bands. |
| India | FY 2026-27 new regime. |
| Singapore | YA 2026. |

### Tax (`/tax`)

- **VAT calculator** (`/tax/vat-calculator`). Add VAT to a net amount or extract VAT from a gross amount, at a rate you type in.
- **VAT rates by country** (`/tax/vat-rates`, plus `/tax/vat-rates/[country]`). Lookup pages for standard and reduced rates.
- **US sales tax** (`/tax/sales-tax`, plus `/tax/sales-tax/[state]`). State rate plus an optional average local rate.

VAT/GST countries in `src/data/vat-rates.ts` (26): United Kingdom, Germany, France, Italy, Spain, Netherlands, Belgium, Austria, Portugal, Ireland, Sweden, Denmark, Norway, Finland, Poland, Switzerland, Canada (GST 5% only; no provincial HST/PST), Australia, New Zealand, Japan, South Korea, India, Singapore, South Africa, Brazil, Mexico.

US sales-tax coverage in `src/data/us-states.ts`: all 50 states plus the District of Columbia. The file cites Tax Foundation data for 1 January 2026. Local amounts are statewide averages, not city-specific rates.

### Freelance (`/freelance`)

- **Freelance rate** (`/freelance/freelance-rate-calculator`, plus `/freelance/freelance-rate/[role]`). Hourly and day rates from a target annual income, billable hours/week, weeks/year, and overhead percent. Defaults: 30 billable hours, 48 weeks, 20% overhead. Day rate assumes an 8-hour day.
- **Day rate to salary** (`/freelance/day-rate-to-salary`). Contractor day rate to annual, monthly, and weekly equivalents. Defaults: 5 days/week, 48 weeks/year.
- **Hourly to annual** (`/freelance/hourly-to-annual`). Hourly wage to annual, monthly, weekly, and daily figures. Daily uses an 8-hour day.

Role pages in `src/data/freelance-roles.ts` use hardcoded USD averages: Web Developer, Graphic Designer, Copywriter, Data Analyst, Project Manager, UX Designer, Mobile Developer, DevOps Engineer, Marketing Consultant, Accountant, Video Editor, Photographer, SEO Specialist, Business Analyst, Software Architect.

## Rate data

| File | Contents |
| --- | --- |
| `src/data/countries.ts` | Income-tax brackets, personal allowance, social-security brackets |
| `src/data/vat-rates.ts` | Standard and reduced VAT/GST rates |
| `src/data/us-states.ts` | State, average local, and combined sales-tax rates |
| `src/data/freelance-roles.ts` | Benchmark hourly and day rates by role |

Math lives in `src/lib/calculators.ts`.

Rates here are not official publications. Confirm them with the tax authority for the country or state before you use a result. Nothing in this project is tax advice.

## Install, run, and build

Needs Node.js 20.9 or newer (Next.js 16). This repo ships a `package-lock.json`, so npm is enough.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

`next.config.ts` sets `output: "export"`, so the production build writes a static site to `out/`. Serve that folder with any static file server:

```bash
npx --yes serve out
```

`npm start` (`next start`) is listed in `package.json` but is meant for a Next.js Node server, not a static export. Use `npm run dev` while developing, and `npm run build` plus a static server for the export.

```bash
npm run lint
```

## Project structure

```
src/app/                      Pages (App Router), sitemap, robots, privacy, terms
src/components/               Header, footer, shared UI
src/components/calculators/   Client-side calculator forms
src/data/                     Rate tables
src/lib/                      Tax, VAT, sales-tax, IndexNow, and rate helpers
scripts/                      CLI (IndexNow submit)
public/                       Static files, IndexNow key
```

`next.config.ts` also sets `trailingSlash: true` and `images.unoptimized: true` for the static export.

## IndexNow, Bing, and webmaster tools

Production deploys ping [IndexNow](https://www.indexnow.org/documentation) so Bing (and other IndexNow engines) can recrawl changed pages without waiting for a sitemap fetch.

- Host: `www.taxcalcbase.com`
- Key file (public on purpose): `https://www.taxcalcbase.com/d7f51bbd9031008bfd13a9431c949c31.txt`
- Config: `INDEXNOW_KEY` in `src/lib/indexnow.ts`, same value in `public/<key>.txt`

After each successful Vercel **Production** deployment, `.github/workflows/indexnow.yml` fetches the live sitemap, diffs `loc`/`lastmod` against the previous snapshot, and POSTs new or changed URLs to `https://api.indexnow.org/indexnow` in batches of at most 10,000. It checks that the key file returns HTTP 200 before submitting. A 403 is retried at 30s, 60s, then 120s (IndexNow sometimes rejects a brand-new key for a short window); a 403 after that fails the job. Sitemap `lastmod` values are data or copy dates (`src/lib/sitemap-dates.ts`), not build time, so the diff stays meaningful.

The snapshot is a workflow artifact named `indexnow-state` containing `indexnow-state.json` (not a dotfile). `deployment_status` is not tied to a branch or tag ref, so `actions/cache` restore/save is rejected. `upload-artifact@v4+` also skips hidden files by default; a seed of `.indexnow-state.json` wrote the file then failed the upload, so later deploys kept re-seeding. Each successful run uploads the artifact; the next run downloads the newest unexpired one. If none exists, the script **seeds** the live sitemap as already submitted and POSTs nothing. The job fails if that file is missing before upload. Use `--full` only when you intend a mass submit.

### Manual / full submit

Once the key file is live on production:

```bash
npm run indexnow
npm run indexnow -- --full
```

`--full` submits every URL in the live sitemap. The GitHub Action has the same option: Actions → IndexNow → Run workflow → tick **Submit every URL in the live sitemap**.

Local runs write `indexnow-state.json` (gitignored). CI restores that file from the last successful run's artifact. A local run with no snapshot also seeds (0 URLs POSTed) unless you pass `--full`.

Response codes the script logs: 200/202 accepted, 403 key invalid (retried 30s/60s/120s), 422 host mismatch, 429 rate limited (backoff).

### Owner: Bing, Yandex, Google verification

`robots.txt` already lists `Sitemap: https://www.taxcalcbase.com/sitemap.xml` and allows Bingbot.

Set these on the Vercel project (Production) if you want the matching meta tags. They are inlined at build time and omitted when empty:

| Env var | Meta tag |
| --- | --- |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | `msvalidate.01` |
| `NEXT_PUBLIC_YANDEX_VERIFICATION` | `yandex-verification` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `google-site-verification` |

Bing Webmaster: import the site from Google Search Console, or add `www.taxcalcbase.com`, paste the Bing verification code into `NEXT_PUBLIC_BING_SITE_VERIFICATION`, redeploy, then confirm. After the IndexNow key file is 200, a missing snapshot seeds the live sitemap as already submitted. Use a full submit only when you need every URL notified again.

Yandex Webmaster: add `https://www.taxcalcbase.com/`, choose the HTML meta tag method, put the code in `NEXT_PUBLIC_YANDEX_VERIFICATION`, redeploy, then confirm.

Google Search Console: only needed if the property is not verified yet; same pattern with `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.

## Contributing

Issues and pull requests are welcome.

- Put rate updates in the matching file under `src/data/`. Include a source and tax year in a comment, the way existing entries do.
- Put calculation changes in `src/lib/calculators.ts` and the calculator component that uses them.
- Keep the models honest: if a country still uses a simplified bracket, say so in the comment rather than presenting it as a full tax engine.
- Run `npm run lint` and `npm run build` before you open a PR.

## License

MIT. Copyright (c) 2026 Timchosen Uzua. See [LICENSE](LICENSE).
