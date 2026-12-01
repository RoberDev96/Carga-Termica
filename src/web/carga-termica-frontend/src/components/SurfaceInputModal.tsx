import { useState } from 'react';
import { MaterialSelector } from './MaterialSelector';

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

  if (!isOpen) return null;

  const handleChange = (direction: keyof SurfaceInputs, value: string) => {
    const numValue = parseFloat(value);
    setValues(prev => ({
      ...prev,
      [direction]: isNaN(numValue) ? 0 : numValue,
    }));
  };

  const handleSave = () => {
    onSave(values, materialId);
    onClose();
  };

  const total = values.norte + values.sur + values.este + values.oeste;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {description && (
          <p className="text-sm text-slate-500 mb-4">{description}</p>
        )}

        {/* Áreas por orientación */}
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700">Norte</label>
            <div className="relative">
              <input
                type="number"
                value={values.norte || ''}
                onChange={(e) => handleChange('norte', e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-12 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Sur</label>
            <div className="relative">
              <input
                type="number"
                value={values.sur || ''}
                onChange={(e) => handleChange('sur', e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-12 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Este</label>
            <div className="relative">
              <input
                type="number"
                value={values.este || ''}
                onChange={(e) => handleChange('este', e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-12 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {unit}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Oeste</label>
            <div className="relative">
              <input
                type="number"
                value={values.oeste || ''}
                onChange={(e) => handleChange('oeste', e.target.value)}
                min={0}
                step={1}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-12 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                placeholder="0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                {unit}
              </span>
            </div>
          </div>
        </div>

        {/* Selector de material */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <label className="block text-sm font-medium text-slate-700 mb-2">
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
        <div className="mt-6 pt-4 border-t border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-slate-600">Total área:</span>
            <span className={`text-lg font-bold ${color}`}>
              {total} {unit}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-sky-600 rounded-lg hover:bg-sky-700 transition-colors"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
