"use client";

import { useMemo, useState } from "react";
import CalculatorCard from "@/components/CalculatorCard";
import CopyLink from "@/components/calc/CopyLink";
import {
  ResultHeadline,
  ResultNote,
  ResultRows,
  ResultShell,
} from "@/components/calc/Result";
import { calculateBrazilClt } from "@/lib/brazil-clt";
import { formatLocaleMoney } from "@/lib/i18n-format";
import { buildQuery, finiteNumber, useQueryDefaults, useShareQuery } from "@/lib/use-share-query";

const money = (value: number) => formatLocaleMoney(value, "pt-BR", "BRL");

export default function BrazilCltCalculator() {
  const [salary, setSalary] = useState("5000");
  const [dependents, setDependents] = useState("0");

  useQueryDefaults((params) => {
    const shared = finiteNumber(params.get("salario"));
    if (shared !== null && shared >= 0) setSalary(String(shared));
    const deps = finiteNumber(params.get("dependentes"));
    if (deps !== null && deps >= 0) setDependents(String(Math.floor(deps)));
  });

  const monthlyGross = Number.parseFloat(salary);
  const depCount = Number.parseInt(dependents, 10);
  const valid =
    Number.isFinite(monthlyGross) &&
    monthlyGross >= 0 &&
    Number.isFinite(depCount) &&
    depCount >= 0;

  const result = useMemo(
    () =>
      valid
        ? calculateBrazilClt({ monthlyGross, dependents: depCount })
        : null,
    [valid, monthlyGross, depCount]
  );

  useShareQuery(
    buildQuery({
      salario: valid ? monthlyGross : "",
      dependentes: valid ? depCount : "",
    })
  );

  return (
    <CalculatorCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="salario-bruto" className="field-label">
            Salário bruto mensal (CLT)
          </label>
          <input
            id="salario-bruto"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            className="field-input"
            placeholder="5000"
          />
        </div>
        <div>
          <label htmlFor="dependentes" className="field-label">
            Dependentes no IRRF
          </label>
          <input
            id="dependentes"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={dependents}
            onChange={(event) => setDependents(event.target.value)}
            className="field-input"
            placeholder="0"
          />
        </div>
      </div>

      {!result ? (
        <p className="mt-6 border-t border-hairline pt-5 text-sm text-muted-foreground">
          Informe o salário bruto mensal para ver INSS, IRRF e o líquido.
        </p>
      ) : (
        <ResultShell>
          <ResultHeadline
            label="Salário líquido mensal"
            value={money(result.monthlyNet)}
            note={`Em 12 meses, sem 13º: ${money(result.annualNet)}`}
            action={<CopyLink label="Copiar link do resultado" />}
          />
          <ResultRows
            rows={[
              { label: "Salário bruto mensal", value: money(result.monthlyGross) },
              { label: "INSS (empregado)", value: money(result.inss) },
              {
                label:
                  result.deductionUsed === "simplified"
                    ? "Desconto simplificado (IRRF)"
                    : "Deduções legais (INSS + dependentes)",
                value: money(result.deductionAmount),
              },
              { label: "Base de cálculo do IRRF", value: money(result.taxableBase) },
              { label: "IRRF mensal", value: money(result.irrF), emphasis: true },
              { label: "Líquido mensal", value: money(result.monthlyNet) },
              { label: "Bruto anual (12 meses)", value: money(result.annualGross) },
              { label: "Líquido anual (12 meses)", value: money(result.annualNet) },
            ]}
          />
          <ResultNote>
            O 13º salário é pago e tributado à parte. Os totais anuais acima
            multiplicam o mês por 12 e não incluem 13º, férias nem FGTS.
          </ResultNote>
        </ResultShell>
      )}
    </CalculatorCard>
  );
}
