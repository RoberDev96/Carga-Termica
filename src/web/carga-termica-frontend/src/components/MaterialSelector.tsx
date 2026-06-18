import { useState } from 'react';
import { useMaterials } from '../hooks/useMaterials';

interface MaterialSelectorProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  disabled?: boolean;
}

export function MaterialSelector({ 
  value, 
  onChange, 
  onBlur, 
  error,
  disabled = false 
}: MaterialSelectorProps) {
  const { materialesAgrupados, categoriasOrdenadas } = useMaterials();
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>(
    // Si hay un valor seleccionado, buscar su categoría
    value ? 
      Object.values(materialesAgrupados).find((materiales) =>
        materiales.some(m => m.id === value)
      )?.[0]?.categoria || categoriasOrdenadas[0] || ''
    : categoriasOrdenadas[0] || ''
  );

  // Obtener materiales de la categoría seleccionada
  const materialesDeCategoria = categoriaSeleccionada 
    ? materialesAgrupados[categoriaSeleccionada] || []
    : [];

  // Manejar cambio de categoría
  const handleCategoriaChange = (cat: string) => {
    setCategoriaSeleccionada(cat);
    // Seleccionar el primer material de la nueva categoría (opcional)
    const primerosMateriales = materialesAgrupados[cat] || [];
    if (primerosMateriales.length > 0) {
      onChange(primerosMateriales[0].id);
    } else {
      onChange('');
    }
  };

  // Obtener el nombre del material seleccionado para mostrarlo
  const materialSeleccionado = value 
    ? Object.values(materialesAgrupados).flat().find(m => m.id === value)
    : null;

  return (
    <div className="space-y-2">
      {/* Selector de categoría */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">
          Categoría de Material
        </label>
        <select
          value={categoriaSeleccionada}
          onChange={(e) => handleCategoriaChange(e.target.value)}
          disabled={disabled}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none disabled:opacity-50"
        >
          <option value="">Selecciona una categoría</option>
          {categoriasOrdenadas.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({materialesAgrupados[cat]?.length || 0})
            </option>
          ))}
        </select>
      </div>

      {/* Selector de material específico */}
      {categoriaSeleccionada && (
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Material
          </label>
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            disabled={disabled || materialesDeCategoria.length === 0}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none disabled:opacity-50"
          >
            <option value="">
              {materialesDeCategoria.length === 0 
                ? 'No hay materiales en esta categoría' 
                : 'Selecciona un material'}
            </option>
            {materialesDeCategoria.map((material) => (
              <option key={material.id} value={material.id}>
                {material.nombre}
                {material.densidad && ` (${material.densidad} kg/m³)`}
                {material.conductividad && ` | k: ${material.conductividad} W/mK`}
                {!material.densidad && material.conductividad && ` (k: ${material.conductividad} W/mK)`}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Mostrar propiedades del material seleccionado */}
      {materialSeleccionado && (
        <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span className="text-slate-600">Resistencia térmica: </span>
            <span className="font-mono font-medium text-slate-800">
              {materialSeleccionado.resistenciaTermica.toFixed(3)} m²·K/W
            </span>
          </div>
          {materialSeleccionado.densidad && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span className="text-slate-600">Densidad: </span>
              <span className="font-mono font-medium text-slate-800">
                {materialSeleccionado.densidad} kg/m³
              </span>
            </div>
          )}
          {materialSeleccionado.conductividad && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span className="text-slate-600">Conductividad: </span>
              <span className="font-mono font-medium text-slate-800">
                {materialSeleccionado.conductividad.toFixed(3)} W/m·K
              </span>
            </div>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 border-t border-slate-200">
            <span className="text-slate-600">Categoría: </span>
            <span className="font-medium text-slate-800">
              {materialSeleccionado.categoria}
            </span>
          </div>
        </div>
      )}

      {error && (
        <span className="mt-1 flex items-center gap-1 text-sm text-red-600">
          ⚠️ {error}
        </span>
      )}
    </div>
  );
}
