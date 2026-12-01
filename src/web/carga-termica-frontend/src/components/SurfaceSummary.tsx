interface SurfaceSummaryProps {
  label: string;
  values: { norte: number; sur: number; este: number; oeste: number };
  unit: string;
  icon: string;
  color: string;
  onClick: () => void;
}

export function SurfaceSummary({
  label,
  values,
  unit,
  icon,
  color,
  onClick,
}: SurfaceSummaryProps) {
  const total = values.norte + values.sur + values.este + values.oeste;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-sky-300 hover:bg-slate-100 transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="font-medium text-slate-700">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`font-bold ${color}`}>
            {total} {unit}
          </span>
          <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Mini desglose de orientaciones */}
      <div className="mt-2 grid grid-cols-4 gap-1 text-xs text-slate-500">
        <div>
          <span className="block text-slate-400">N</span>
          <span className="font-mono">{values.norte}</span>
        </div>
        <div>
          <span className="block text-slate-400">S</span>
          <span className="font-mono">{values.sur}</span>
        </div>
        <div>
          <span className="block text-slate-400">E</span>
          <span className="font-mono">{values.este}</span>
        </div>
        <div>
          <span className="block text-slate-400">O</span>
          <span className="font-mono">{values.oeste}</span>
        </div>
      </div>
    </div>
  );
}