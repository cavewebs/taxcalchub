import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "TaxCalcBase – free salary, tax and freelance calculators";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          background: "#fafafa",
          color: "#111111",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#4b5563",
            fontFamily: "ui-monospace, Menlo, monospace",
          }}
        >
          TaxCalcBase
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              fontWeight: 600,
              maxWidth: 900,
            }}
          >
            Know what you actually take home.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#374151",
              maxWidth: 760,
            }}
          >
            Salary after tax, VAT, US sales tax and freelance rates. Calculated
            in the browser against published figures.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "ui-monospace, Menlo, monospace",
            fontSize: 20,
            color: "#166534",
          }}
        >
          <span>www.taxcalcbase.com</span>
          <span>17 countries · 51 US states</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
