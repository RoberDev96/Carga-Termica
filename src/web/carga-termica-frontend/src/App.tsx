import { InputForm } from "./components/InputForm";
import { calculateLoads } from "../../../core/rtsEngine";
import type { FormData } from "./schemas/form";
import { lazy, Suspense, useState } from "react";
import ResultsSkeleton from "./components/ResultsSkeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const ResultsModal = lazy(() => import("./components/ResultsModal"));

function App() {

  type LoadResults = ReturnType<typeof calculateLoads>;

  const [result, setResult] = useState<LoadResults | null>(null);

  const handleCalculate = (data: FormData) => {
    const resultado = calculateLoads(data)
    setResult(resultado)
  }

  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>

      <main className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-6 bg-surface-1 p-3 md:grid-cols-[minmax(320px,440px)_minmax(0,1fr)] md:gap-4 md:p-6 lg:gap-6">
        <InputForm onSubmit={handleCalculate} />

        <div className="min-w-0">
          {result && (
            <Suspense
              fallback={<ResultsSkeleton />}>
              <ResultsModal results={result} onClose={() => setResult(null)} />
            </Suspense>
          )}
        </div>
      </main >
      <ReactQueryDevtools initialIsOpen={true} />
    </QueryClientProvider>

  )
}

export default App
