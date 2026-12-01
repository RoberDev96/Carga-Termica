import { useState } from 'react';
import { useMaterials } from '../hooks/useMaterials';

interface MaterialSelectorProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  error?: string;
  disabled?: boolean;
  materialCategory?: string;
}

export function MaterialSelector({
  value,
  onChange,
  onBlur,
  error,
  disabled = false,
  materialCategory,
}: MaterialSelectorProps) {
  const { materialesAgrupados, categoriasOrdenadas } = useMaterials();
  const categoriasPermitidas = materialCategory?.split('|').map((cat) => cat.trim()).filter(Boolean);
  const categoriasVisibles = categoriasPermitidas?.length
    ? categoriasOrdenadas.filter((cat) => categoriasPermitidas.includes(cat))
    : categoriasOrdenadas;
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>(
    // Si hay un valor seleccionado, buscar su categoría
    value
      ? Object.entries(materialesAgrupados).find(([, materiales]) =>
        materiales.some((m) => m.id === value)
      )?.[0] || categoriasVisibles[0] || ''
      : categoriasVisibles[0] || ''
  );

  // Obtener materiales de la categoría seleccionada
  const materialesDeCategoria = categoriaSeleccionada
    ? materialesAgrupados[categoriaSeleccionada] || []
    : [];

  // Manejar cambio de categoría
  const handleCategoriaChange = (cat: string) => {
    setCategoriaSeleccionada(cat);
    const primerosMateriales = materialesAgrupados[cat] || [];
    if (primerosMateriales.length > 0) {
      onChange(primerosMateriales[0].id);
    } else {
      onChange('');
    }
  };

  // Obtener el material seleccionado
  const materialSeleccionado = value
    ? Object.values(materialesAgrupados).flat().find((m) => m.id === value)
    : null;

  // Verificar si es un vidrio (tiene propiedades específicas)
  const esVidrio = materialSeleccionado?.categoria === 'Vidrios' && materialSeleccionado.propiedades;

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
          {categoriasVisibles.map((cat) => (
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
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Panel de propiedades del material seleccionado */}
      {materialSeleccionado && (
        <div className="mt-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
          {/* Propiedades generales */}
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

          {/* Propiedades específicas de vidrio */}
          {esVidrio && (
            <div className="mt-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
              <div className="font-medium text-blue-700 text-xs mb-1">
                🔍 Propiedades del vidrio:
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {materialSeleccionado.propiedades?.uValor && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">U-valor:</span>
                    <span className="font-mono font-medium text-slate-800">
                      {materialSeleccionado.propiedades.uValor} W/m²K
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.shgc !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">SHGC:</span>
                    <span className="font-mono font-medium text-slate-800">
                      {materialSeleccionado.propiedades.shgc}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.vt !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">VT:</span>
                    <span className="font-mono font-medium text-slate-800">
                      {materialSeleccionado.propiedades.vt}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.tipo && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Tipo:</span>
                    <span className="font-medium text-slate-800 capitalize">
                      {materialSeleccionado.propiedades.tipo}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.gas && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Gas:</span>
                    <span className="font-medium text-slate-800 capitalize">
                      {materialSeleccionado.propiedades.gas}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.lowE !== undefined && (
                  <div className="flex justify-between col-span-2">
                    <span className="text-slate-600">Low-E:</span>
                    <span className="font-medium text-emerald-600">
                      {materialSeleccionado.propiedades.lowE ? '✅ Sí' : '❌ No'}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.coating &&
                  materialSeleccionado.propiedades.coating !== 'none' && (
                    <div className="flex justify-between col-span-2">
                      <span className="text-slate-600">Recubrimiento:</span>
                      <span className="font-medium text-slate-800 capitalize">
                        {materialSeleccionado.propiedades.coating}
                      </span>
                    </div>
                  )}
                {materialSeleccionado.propiedades?.seguridad &&
                  materialSeleccionado.propiedades.seguridad !== 'none' && (
                    <div className="flex justify-between col-span-2">
                      <span className="text-slate-600">Seguridad:</span>
                      <span className="font-medium text-slate-800 capitalize">
                        {materialSeleccionado.propiedades.seguridad}
                      </span>
                    </div>
                  )}
                {materialSeleccionado.propiedades?.altaGanancia && (
                  <div className="flex justify-between col-span-2">
                    <span className="text-slate-600">Alta ganancia solar:</span>
                    <span className="font-medium text-amber-600">✅ Sí</span>
                  </div>
                )}
              </div>
            </div>
          )}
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
