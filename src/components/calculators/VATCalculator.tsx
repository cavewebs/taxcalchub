"use client";

import { useMemo, useState } from "react";
import { calculateVAT } from "@/lib/calculators";
import type { Locale } from "@/data/locale-routes";
import { formatCurrency, formatPercent } from "@/lib/formatting";
import { formatLocaleMoney, formatLocalePercent } from "@/lib/i18n-format";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";

interface VATCalculatorProps {
  defaultRate?: number;
  currencySymbol?: string;
  currency?: string;
  locale?: Locale;
}

const COPY = {
  en: {
    amountAdd: "Amount before VAT",
    amountRemove: "Amount including VAT",
    rate: "VAT rate (%)",
    calculation: "Calculation",
    add: "Add VAT to a net amount",
    remove: "Remove VAT from a gross amount",
    empty: "Enter an amount and a rate to see the VAT breakdown.",
    grossTotal: "Gross total",
    netAmount: "Net amount",
    vatAt: (rate: string) => `VAT at ${rate}`,
    vatIs: (rate: string, vat: string) => `VAT at ${rate} is ${vat}`,
    grossAmount: "Gross amount",
    addNote: "Gross = net × (1 + rate).",
    removeNote:
      "Net = gross ÷ (1 + rate), which is not the same as taking the rate off the gross.",
    copy: "Copy result link",
  },
  "pt-BR": {
    amountAdd: "Valor sem imposto",
    amountRemove: "Valor com imposto",
    rate: "Alíquota (%)",
    calculation: "Cálculo",
    add: "Somar o imposto a um valor líquido",
    remove: "Tirar o imposto de um valor bruto",
    empty: "Informe um valor e uma alíquota para ver o resultado.",
    grossTotal: "Total com imposto",
    netAmount: "Valor sem imposto",
    vatAt: (rate: string) => `Imposto a ${rate}`,
    vatIs: (rate: string, vat: string) => `O imposto a ${rate} é ${vat}`,
    grossAmount: "Valor com imposto",
    addNote: "Bruto = líquido × (1 + alíquota).",
    removeNote:
      "Líquido = bruto ÷ (1 + alíquota). Não é o mesmo que descontar a alíquota do bruto.",
    copy: "Copiar link do resultado",
  },
  de: {
    amountAdd: "Betrag ohne Umsatzsteuer",
    amountRemove: "Betrag einschließlich Umsatzsteuer",
    rate: "Umsatzsteuersatz (%)",
    calculation: "Berechnung",
    add: "USt auf einen Nettobetrag aufschlagen",
    remove: "USt aus einem Bruttobetrag herausrechnen",
    empty: "Betrag und Satz eingeben, um die Aufschlüsselung zu sehen.",
    grossTotal: "Bruttobetrag",
    netAmount: "Nettobetrag",
    vatAt: (rate: string) => `USt ${rate}`,
    vatIs: (rate: string, vat: string) => `USt ${rate} beträgt ${vat}`,
    grossAmount: "Bruttobetrag",
    addNote: "Brutto = Netto × (1 + Satz).",
    removeNote:
      "Netto = Brutto ÷ (1 + Satz). Das ist nicht dasselbe wie den Satz vom Brutto abzuziehen.",
    copy: "Link zum Ergebnis kopieren",
  },
  fr: {
    amountAdd: "Montant hors taxe",
    amountRemove: "Montant TTC",
    rate: "Taux de TVA (%)",
    calculation: "Calcul",
    add: "Ajouter la TVA à un HT",
    remove: "Retirer la TVA d'un TTC",
    empty: "Saisissez un montant et un taux pour voir la TVA.",
    grossTotal: "Total TTC",
    netAmount: "Montant HT",
    vatAt: (rate: string) => `TVA à ${rate}`,
    vatIs: (rate: string, vat: string) => `La TVA à ${rate} est ${vat}`,
    grossAmount: "Montant TTC",
    addNote: "TTC = HT × (1 + taux).",
    removeNote:
      "HT = TTC ÷ (1 + taux). Ce n'est pas le taux appliqué au TTC.",
    copy: "Copier le lien du résultat",
  },
  "es-ES": {
    amountAdd: "Importe sin IVA",
    amountRemove: "Importe con IVA",
    rate: "Tipo de IVA (%)",
    calculation: "Cálculo",
    add: "Sumar IVA a un importe neto",
    remove: "Quitar IVA de un importe bruto",
    empty: "Indique un importe y un tipo para ver el IVA.",
    grossTotal: "Total con IVA",
    netAmount: "Importe sin IVA",
    vatAt: (rate: string) => `IVA al ${rate}`,
    vatIs: (rate: string, vat: string) => `El IVA al ${rate} es ${vat}`,
    grossAmount: "Importe con IVA",
    addNote: "Con IVA = sin IVA × (1 + tipo).",
    removeNote:
      "Sin IVA = con IVA ÷ (1 + tipo). No es restar el tipo del bruto.",
    copy: "Copiar enlace del resultado",
  },
  "es-MX": {
    amountAdd: "Importe sin IVA",
    amountRemove: "Importe con IVA",
    rate: "Tasa de IVA (%)",
    calculation: "Cálculo",
    add: "Sumar IVA a un importe neto",
    remove: "Quitar IVA de un importe con impuesto",
    empty: "Capture un importe y una tasa para ver el IVA.",
    grossTotal: "Total con IVA",
    netAmount: "Importe sin IVA",
    vatAt: (rate: string) => `IVA al ${rate}`,
    vatIs: (rate: string, vat: string) => `El IVA al ${rate} es ${vat}`,
    grossAmount: "Importe con IVA",
    addNote: "Con IVA = sin IVA × (1 + tasa).",
    removeNote:
      "Sin IVA = con IVA ÷ (1 + tasa). No es restar la tasa del total.",
    copy: "Copiar enlace del resultado",
  },
  it: {
    amountAdd: "Imponibile",
    amountRemove: "Importo IVA inclusa",
    rate: "Aliquota IVA (%)",
    calculation: "Calcolo",
    add: "Aggiungi IVA all'imponibile",
    remove: "Scorpora IVA dal lordo",
    empty: "Inserisci importo e aliquota per vedere l'IVA.",
    grossTotal: "Totale IVA inclusa",
    netAmount: "Imponibile",
    vatAt: (rate: string) => `IVA ${rate}`,
    vatIs: (rate: string, vat: string) => `L'IVA ${rate} è ${vat}`,
    grossAmount: "Importo IVA inclusa",
    addNote: "Lordo = netto × (1 + aliquota).",
    removeNote:
      "Netto = lordo ÷ (1 + aliquota). Non è togliere l'aliquota dal lordo.",
    copy: "Copia il link del risultato",
  },
  nl: {
    amountAdd: "Bedrag exclusief btw",
    amountRemove: "Bedrag inclusief btw",
    rate: "Btw-tarief (%)",
    calculation: "Berekening",
    add: "Btw optellen bij exclusief",
    remove: "Btw halen uit inclusief",
    empty: "Vul een bedrag en een tarief in om de btw te zien.",
    grossTotal: "Totaal inclusief",
    netAmount: "Bedrag exclusief",
    vatAt: (rate: string) => `Btw ${rate}`,
    vatIs: (rate: string, vat: string) => `Btw ${rate} is ${vat}`,
    grossAmount: "Bedrag inclusief",
    addNote: "Inclusief = exclusief × (1 + tarief).",
    removeNote:
      "Exclusief = inclusief ÷ (1 + tarief). Dat is niet het tarief van het bruto aftrekken.",
    copy: "Kopieer resultaatlink",
  },
  pl: {
    amountAdd: "Kwota netto",
    amountRemove: "Kwota brutto",
    rate: "Stawka VAT (%)",
    calculation: "Obliczenie",
    add: "Dodaj VAT do netto",
    remove: "Odejmij VAT od brutto",
    empty: "Podaj kwotę i stawkę, żeby zobaczyć VAT.",
    grossTotal: "Suma brutto",
    netAmount: "Kwota netto",
    vatAt: (rate: string) => `VAT ${rate}`,
    vatIs: (rate: string, vat: string) => `VAT ${rate} to ${vat}`,
    grossAmount: "Kwota brutto",
    addNote: "Brutto = netto × (1 + stawka).",
    removeNote:
      "Netto = brutto ÷ (1 + stawka). To nie jest odjęcie stawki od brutto.",
    copy: "Kopiuj link wyniku",
  },
  ja: {
    amountAdd: "税抜金額",
    amountRemove: "税込金額",
    rate: "消費税率（%）",
    calculation: "計算",
    add: "税抜に消費税を足す",
    remove: "税込から消費税を取る",
    empty: "金額と税率を入れると内訳が出ます。",
    grossTotal: "税込合計",
    netAmount: "税抜金額",
    vatAt: (rate: string) => `消費税 ${rate}`,
    vatIs: (rate: string, vat: string) => `${rate}の消費税は ${vat}`,
    grossAmount: "税込金額",
    addNote: "税込 = 税抜 × (1 + 税率)。",
    removeNote:
      "税抜 = 税込 ÷ (1 + 税率)。税込の税率分を引く方法ではありません。",
    copy: "結果リンクをコピー",
  },
} as const;

export default function VATCalculator({
  defaultRate = 20,
  currencySymbol = "$",
  currency,
  locale = "en",
}: VATCalculatorProps) {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(String(defaultRate));
  const [mode, setMode] = useState<"add" | "remove">("add");

  useQueryDefaults((params) => {
    const sharedAmount = finiteNumber(params.get("amount"));
    if (sharedAmount !== null && sharedAmount >= 0) setAmount(String(sharedAmount));

    const sharedRate = finiteNumber(params.get("rate"));
    if (sharedRate !== null && sharedRate >= 0) setRate(String(sharedRate));

    const sharedMode = params.get("mode");
    if (sharedMode === "add" || sharedMode === "remove") setMode(sharedMode);
  });

  const parsedAmount = Number.parseFloat(amount);
  const parsedRate = Number.parseFloat(rate);
  const valid =
    Number.isFinite(parsedAmount) &&
    parsedAmount >= 0 &&
    Number.isFinite(parsedRate) &&
    parsedRate >= 0;

  const result = useMemo(
    () => (valid ? calculateVAT(parsedAmount, parsedRate, mode === "remove") : null),
    [valid, parsedAmount, parsedRate, mode]
  );

  useShareQuery(
    buildQuery({
      amount: valid ? parsedAmount : "",
      rate: valid ? parsedRate : "",
      mode,
    })
  );

  const t = COPY[locale];
  const money = (value: number) =>
    currency && locale !== "en"
      ? formatLocaleMoney(value, locale, currency)
      : formatCurrency(value, currencySymbol);
  const percent = (value: number) =>
    locale === "en"
      ? formatPercent(value)
      : formatLocalePercent(value, locale);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vat-amount" className="field-label">
            {mode === "add" ? t.amountAdd : t.amountRemove}
          </label>
          <input
            id="vat-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="field-input"
            placeholder="1000"
          />
        </div>

        <div>
          <label htmlFor="vat-rate" className="field-label">
            {t.rate}
          </label>
          <input
            id="vat-rate"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.1"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            className="field-input"
            placeholder="20"
          />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="field-label">{t.calculation}</legend>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: "add", label: t.add },
                { value: "remove", label: t.remove },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-sm transition-colors duration-150 ${
                  mode === option.value
                    ? "border-primary bg-[rgba(22,101,52,0.08)] text-primary"
                    : "border-[#d4d4d4] bg-white text-ink hover:border-[#9ca3af]"
                }`}
                style={{ borderRadius: 4 }}
              >
                <input
                  type="radio"
                  name="vat-mode"
                  value={option.value}
                  checked={mode === option.value}
                  onChange={() => setMode(option.value)}
                  className="accent-[#166534]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground" aria-live="polite">
          {t.empty}
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label={mode === "add" ? t.grossTotal : t.netAmount}
            value={money(mode === "add" ? result.gross : result.net)}
            note={t.vatIs(percent(parsedRate), money(result.vat))}
            action={<CopyLink label={t.copy} />}
          />

          <ResultRows
            rows={[
              { label: t.netAmount, value: money(result.net) },
              {
                label: t.vatAt(percent(parsedRate)),
                value: money(result.vat),
                emphasis: true,
              },
              { label: t.grossAmount, value: money(result.gross) },
            ]}
          />

          <ResultNote>{mode === "add" ? t.addNote : t.removeNote}</ResultNote>
        </ResultShell>
      )}
    </div>
  );
}
