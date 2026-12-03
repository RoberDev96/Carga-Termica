interface ResultSummaryProps {
  watts: number;
  btuH: number;
  TR: number;
  mode: "cooling" | "heating";
}

export default function ResultSummary({
  watts,
  btuH,
  TR,
  mode,
}: ResultSummaryProps) {
  const formatNumber = (v: number) =>
    v.toLocaleString(undefined, {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    });
  const totalColor = mode === "cooling" ? "text-info" : "text-warning";

  return (
    <div className="w-full rounded-lg border border-border-subtle bg-surface-0 p-4 shadow-sm">
      <div className="text-sm text-text-muted">Carga Total</div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`text-3xl font-semibold font-mono tabular-nums ${totalColor}`}
          >
            {formatNumber(watts)}
          </span>
          <span className="text-base font-medium text-text-muted">W</span>
        </span>
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`text-3xl font-semibold font-mono tabular-nums ${totalColor}`}
          >
            {formatNumber(btuH)}
          </span>
          <span className="text-base font-medium text-text-muted">BTU/h</span>
        </span>
        <span className="inline-flex items-baseline gap-1.5">
          <span
            className={`text-3xl font-semibold font-mono tabular-nums ${totalColor}`}
          >
            {formatNumber(TR)}
          </span>
          <span className="text-base font-medium text-text-muted">TR</span>
        </span>
      </div>
    </div>
  );
}
