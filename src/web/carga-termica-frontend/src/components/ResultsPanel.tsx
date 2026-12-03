import { useState } from "react";
import type { calculateLoads } from "../../../../core/rtsEngine";
import ResultSummary from "./ResultSummary";
import { DesgloseChart } from "./DesgloseChart";

interface ResultsPanelProps {
  results: ReturnType<typeof calculateLoads> | null;
}

export default function ResultsPanel({ results }: ResultsPanelProps) {
  const [active, setActive] = useState<"cooling" | "heating">("cooling");

  if (!results) {
    return (
      <aside className="sticky top-6 flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border-subtle bg-surface-1 p-8 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-12 w-12 text-text-muted opacity-50"
        >
          <path
            d="M8 39h32M13 34V24h7v10m4 0V14h7v20m4 0V19h7v15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="mt-4 text-lg font-medium text-text-primary">
          Esperando parámetros de cálculo
        </div>
        <p className="mt-2 max-w-sm text-sm text-text-muted">
          Completa el formulario de la izquierda y presiona Calcular para
          visualizar el desglose de cargas térmicas.
        </p>
      </aside>
    );
  }

  const cooling = active === "cooling";
  const result = cooling ? results.cooling : results.heating;
  const {
    transmision,
    solar,
    cargaSensiblePersonas,
    cargaLatentePersonas,
    luces,
    equipos,
    infiltracion,
    cargaLatenteInfiltracion,
  } = result.desglose;
  const data = {
    transmision,
    solar: cooling ? solar : -solar,
    personas: cargaSensiblePersonas + cargaLatentePersonas,
    luces,
    equipos,
    infiltracion: infiltracion + cargaLatenteInfiltracion,
    factorSeguridad:
      result.watts -
      (transmision +
        (cooling ? solar : -solar) +
        cargaSensiblePersonas +
        cargaLatentePersonas +
        luces +
        equipos +
        infiltracion +
        cargaLatenteInfiltracion),
  };

  return (
    <aside className="sticky top-6 space-y-5 rounded-xl border border-border-subtle bg-surface-0 p-5 shadow-sm lg:p-6">
      <header>
        <p className="text-sm font-medium text-text-muted">
          Panel de resultados
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-[var(--tracking-display)] text-text-primary">
          Carga térmica estimada
        </h2>
      </header>

      <div
        role="tablist"
        aria-label="Modo de cálculo"
        className="flex flex-wrap gap-2 border-b border-border-subtle pb-3"
      >
        <button
          type="button"
          role="tab"
          aria-selected={cooling}
          aria-controls="dashboard-results-panel"
          tabIndex={cooling ? 0 : -1}
          onClick={() => setActive("cooling")}
          className={`min-h-11 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${cooling ? "bg-accent text-accent-foreground" : "text-text-muted hover:bg-interactive"}`}
        >
          Enfriamiento
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!cooling}
          aria-controls="dashboard-results-panel"
          tabIndex={!cooling ? 0 : -1}
          onClick={() => setActive("heating")}
          className={`min-h-11 rounded-md px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${!cooling ? "bg-accent text-accent-foreground" : "text-text-muted hover:bg-interactive"}`}
        >
          Calefacción
        </button>
      </div>

      <div
        id="dashboard-results-panel"
        role="tabpanel"
        aria-label={
          cooling ? "Resultados de enfriamiento" : "Resultados de calefacción"
        }
        className="space-y-5"
      >
        <ResultSummary
          watts={result.watts}
          btuH={result.btuH}
          TR={result.TR}
          mode={active}
        />
        <section className="rounded-lg border border-border-subtle bg-surface-1 p-4">
          <h3 className="text-base font-semibold text-text-primary">
            Contribución de cargas
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="space-y-2 text-sm text-text-muted">
              {(
                [
                  ["Transmisión", data.transmision],
                  ["Solar", data.solar],
                  ["Personas", data.personas],
                  ["Iluminación", data.luces],
                  ["Equipos", data.equipos],
                  ["Infiltración", data.infiltracion],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4"
                >
                  <span>{label}</span>
                  <span className="font-mono tabular-nums text-text-primary">
                    {value.toLocaleString()} W
                  </span>
                </div>
              ))}
            </div>
            <DesgloseChart
              data={data}
              title={cooling ? "Enfriamiento" : "Calefacción"}
              type={active}
              unidad="W"
            />
          </div>
        </section>
      </div>

      <p className="border-t border-border-subtle pt-4 text-sm text-text-muted">
        Estimación estacionaria basada en promedios históricos y factores fijos;
        verifica los resultados antes del diseño o la selección de equipos.
      </p>
    </aside>
  );
}
