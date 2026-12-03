interface SurfaceSummaryProps {
  label: string;
  values: { norte: number; sur: number; este: number; oeste: number };
  unit: string;
  icon: string;
  onClick: () => void;
}

export function SurfaceSummary({
  label,
  values,
  unit,
  icon,
  onClick,
}: SurfaceSummaryProps) {
  const total = values.norte + values.sur + values.este + values.oeste;

  return (
    <button
      type="button"
      aria-label={`Editar áreas de ${label.toLowerCase()}`}
      onClick={onClick}
      className="w-full cursor-pointer rounded-lg border border-border-subtle bg-surface-1 p-4 text-left text-text-primary transition-[color,background-color,border-color,box-shadow,transform] duration-[--duration-default] hover:border-accent hover:bg-interactive active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus motion-reduce:transition-none"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="font-medium text-text-primary">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold tabular-nums text-accent">
            {total} {unit}
          </span>
          <svg
            className="w-4 h-4 text-text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>

      {/* Mini desglose de orientaciones */}
      <div className="mt-2 grid grid-cols-4 gap-1 text-xs text-text-muted">
        <div>
          <span className="block text-text-muted">N</span>
          <span className="font-mono tabular-nums">{values.norte}</span>
        </div>
        <div>
          <span className="block text-text-muted">S</span>
          <span className="font-mono tabular-nums">{values.sur}</span>
        </div>
        <div>
          <span className="block text-text-muted">E</span>
          <span className="font-mono tabular-nums">{values.este}</span>
        </div>
        <div>
          <span className="block text-text-muted">O</span>
          <span className="font-mono tabular-nums">{values.oeste}</span>
        </div>
      </div>
    </button>
  );
}
