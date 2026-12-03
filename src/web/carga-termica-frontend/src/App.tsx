import { InputForm } from "./components/InputForm";
import { calculateLoads } from "../../../core/rtsEngine";
import type { FormData } from "./schemas/form";
import { useState } from "react";
import ResultsPanel from "./components/ResultsPanel";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
  type LoadResults = ReturnType<typeof calculateLoads>;

  const [result, setResult] = useState<LoadResults | null>(null);

  const handleCalculate = (data: FormData) => {
    const resultado = calculateLoads(data);
    setResult(resultado);
  };

  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <main className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 content-start gap-6 bg-surface-1 p-3 md:p-6 lg:grid-cols-[minmax(400px,1fr)_1.5fr]">
        <header className="col-span-full border-b border-border-subtle pb-4">
          <h1 className="text-xl font-semibold tracking-[var(--tracking-display)] text-text-primary">
            Carga Térmica
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            Configuración del edificio y análisis de cargas térmicas.
          </p>
        </header>
        <section aria-label="Parámetros de cálculo" className="min-w-0">
          <InputForm onSubmit={handleCalculate} />
        </section>
        <section aria-label="Resultados del cálculo" className="min-w-0">
          <ResultsPanel results={result} />
        </section>
        <footer className="col-span-full border-t border-border-subtle bg-surface-1 pt-4 text-sm text-text-muted">
          <p>
            Los resultados son estimaciones basadas en promedios históricos y
            factores fijos. Deben verificarse antes de usarse para diseño o
            selección definitiva de equipos.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span>
              Metodología: estimación estacionaria de cargas térmicas.
            </span>
            <span>Carga Térmica v1.0.0</span>
          </div>
        </footer>
      </main>
      <ReactQueryDevtools initialIsOpen={true} />
    </QueryClientProvider>
  );
}

export default App;
