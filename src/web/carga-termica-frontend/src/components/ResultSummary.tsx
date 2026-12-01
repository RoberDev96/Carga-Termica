interface ResultSummaryProps {
  watts: number;
  btuH: number;
  TR: number;
}

export default function ResultSummary({ watts, btuH, TR }: ResultSummaryProps) {
  const formatNumber = (v: number) => v.toLocaleString(undefined, { maximumFractionDigits: 1, minimumFractionDigits: 1 });
  return (
    <div className="w-full bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
      <div className="text-sm text-slate-500">Carga Total</div>
      <div className="mt-2 flex items-baseline gap-4">
        <div className="text-3xl mono-fira font-bold text-emerald-600">{formatNumber(watts)} W</div>
        <div className="text-lg mono-fira font-semibold text-slate-700">{formatNumber(btuH)} BTU/h</div>
        <div className="text-lg mono-fira font-semibold text-slate-700">{formatNumber(TR)} TR</div>
      </div>
    </div>
  );
}
