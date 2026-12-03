import { useId, useState } from "react";
import { MaterialSelector } from "./MaterialSelector";

interface SurfaceInputs {
  norte: number;
  sur: number;
  este: number;
  oeste: number;
}

interface SurfaceInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: SurfaceInputs, materialId: string) => void;
  title: string;
  description?: string;
  initialValues: SurfaceInputs;
  initialMaterial: string;
  unit: string;
  icon: string;
  color: string;
  materialLabel: string;
  materialCategory?: string; // Opcional: para filtrar materiales por categoría
}

export function SurfaceInputModal({
  isOpen,
  onClose,
  onSave,
  title,
  description,
  initialValues,
  initialMaterial,
  unit,
  icon,
  color,
  materialLabel,
  materialCategory,
}: SurfaceInputModalProps) {
  const [values, setValues] = useState<SurfaceInputs>(initialValues);
  const [materialId, setMaterialId] = useState<string>(initialMaterial);
  const [isClosing, setIsClosing] = useState(false);
  const surfaceId = useId();

  if (!isOpen) return null;

  const handleChange = (direction: keyof SurfaceInputs, value: string) => {
    const numValue = parseFloat(value);
    setValues((prev) => ({
      ...prev,
      [direction]: isNaN(numValue) ? 0 : numValue,
    }));
  };

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(onClose, 120);
  };

  const handleSave = () => {
    onSave(values, materialId);
    handleClose();
  };

  const total = values.norte + values.sur + values.este + values.oeste;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-text-primary/50 transition-opacity duration-(--duration-default) motion-reduce:transition-none ${isClosing ? "opacity-0" : "opacity-100"}`}
    >
      <div
        className={`mx-4 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-border-subtle bg-surface-0 p-6 shadow-md animate-in fade-in zoom-in duration-(--duration-default) transition-[opacity,transform] motion-reduce:animate-none motion-reduce:transition-none ${isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h2 className="text-xl font-bold text-text-primary">{title}</h2>
          </div>
          <button
            type="button"
            aria-label="Cerrar formulario de superficies"
            onClick={handleClose}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-md text-text-muted transition-colors duration-(--duration-default) hover:bg-interactive active:bg-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {description && (
          <p className="mb-4 text-sm text-text-muted">{description}</p>
        )}

        {/* Áreas por orientación */}
        <div className="space-y-3">
          <div>
            <label
              htmlFor={`${surfaceId}-north`}
              className="block text-sm font-medium text-text-primary"
            >
              Norte
            </label>
            <div className="relative">
              <input
                id={`${surfaceId}-north`}
                type="number"
                value={values.norte || ""}
                onChange={(e) => handleChange("norte", e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 pr-12 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm tabular-nums text-text-muted">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${surfaceId}-south`}
              className="block text-sm font-medium text-text-primary"
            >
              Sur
            </label>
            <div className="relative">
              <input
                id={`${surfaceId}-south`}
                type="number"
                value={values.sur || ""}
                onChange={(e) => handleChange("sur", e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 pr-12 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm tabular-nums text-text-muted">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${surfaceId}-east`}
              className="block text-sm font-medium text-text-primary"
            >
              Este
            </label>
            <div className="relative">
              <input
                id={`${surfaceId}-east`}
                type="number"
                value={values.este || ""}
                onChange={(e) => handleChange("este", e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 pr-12 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm tabular-nums text-text-muted">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${surfaceId}-west`}
              className="block text-sm font-medium text-text-primary"
            >
              Oeste
            </label>
            <div className="relative">
              <input
                id={`${surfaceId}-west`}
                type="number"
                value={values.oeste || ""}
                onChange={(e) => handleChange("oeste", e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 pr-12 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm tabular-nums text-text-muted">
                {unit}
              </span>
            </div>
          </div>
        </div>

        {/* Selector de material */}
        <div className="mt-4 pt-4 border-t border-border-subtle">
          <label className="block text-sm font-medium text-text-primary mb-2">
            {materialLabel}
          </label>
          <MaterialSelector
            value={materialId}
            onChange={setMaterialId}
            error={undefined}
            materialCategory={materialCategory}
          />
        </div>

        {/* Resumen y botones */}
        <div className="mt-6 pt-4 border-t border-border-subtle">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-text-muted">
              Total área:
            </span>
            <span className={`text-lg font-bold tabular-nums ${color}`}>
              {total} {unit}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-interactive px-4 py-2 text-sm font-medium text-text-primary transition-colors duration-(--duration-default) hover:bg-surface-elevated active:scale-[0.98] active:bg-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none"
            >
              Cancelar
            </button>
            <button
              type="button"
              disabled={!materialId}
              onClick={handleSave}
              className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors duration-(--duration-default) hover:bg-accent/90 active:scale-[0.98] active:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:bg-interactive disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
