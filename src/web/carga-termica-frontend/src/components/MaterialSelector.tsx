import { useId, useState } from "react";
import { useMaterials } from "../hooks/useMaterials";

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
  const selectorId = useId();
  const { materialesAgrupados, categoriasOrdenadas } = useMaterials();
  const categoriasPermitidas = materialCategory
    ?.split("|")
    .map((cat) => cat.trim())
    .filter(Boolean);
  const categoriasVisibles = categoriasPermitidas?.length
    ? categoriasOrdenadas.filter((cat) => categoriasPermitidas.includes(cat))
    : categoriasOrdenadas;
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>(
    // Si hay un valor seleccionado, buscar su categoría
    value
      ? Object.entries(materialesAgrupados).find(([, materiales]) =>
          materiales.some((m) => m.id === value),
        )?.[0] ||
          categoriasVisibles[0] ||
          ""
      : categoriasVisibles[0] || "",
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
      onChange("");
    }
  };

  // Obtener el material seleccionado
  const materialSeleccionado = value
    ? Object.values(materialesAgrupados)
        .flat()
        .find((m) => m.id === value)
    : null;

  // Verificar si es un vidrio (tiene propiedades específicas)
  const esVidrio =
    materialSeleccionado?.categoria === "Vidrios" &&
    materialSeleccionado.propiedades;

  return (
    <div className="space-y-2">
      {/* Selector de categoría */}
      <div>
        <label
          htmlFor={`${selectorId}-category`}
          className="block text-sm font-semibold text-text-primary mb-1"
        >
          Categoría de Material
        </label>
        <select
          id={`${selectorId}-category`}
          value={categoriaSeleccionada}
          onChange={(e) => handleCategoriaChange(e.target.value)}
          disabled={disabled || categoriasVisibles.length === 0}
          className="w-full min-h-10 rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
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
          <label
            htmlFor={`${selectorId}-choice`}
            className="block text-sm font-semibold text-text-primary mb-1"
          >
            Material
          </label>
          <select
            id={`${selectorId}-choice`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onBlur={onBlur}
            disabled={disabled || materialesDeCategoria.length === 0}
            className="w-full min-h-10 rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
          >
            <option value="">
              {materialesDeCategoria.length === 0
                ? "No hay materiales en esta categoría"
                : "Selecciona un material"}
            </option>
            {materialesDeCategoria.map((material) => (
              <option key={material.id} value={material.id}>
                {material.nombre}
                {material.densidad && ` (${material.densidad} kg/m³)`}
                {material.conductividad &&
                  ` | k: ${material.conductividad} W/mK`}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Panel de propiedades del material seleccionado */}
      {materialSeleccionado && (
        <div className="mt-2 space-y-1 rounded-lg border border-border-subtle bg-surface-1 p-3 text-xs">
          {/* Propiedades generales */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span className="text-text-muted">Resistencia térmica: </span>
            <span className="font-mono tabular-nums font-medium text-text-primary">
              {materialSeleccionado.resistenciaTermica.toFixed(3)} m²·K/W
            </span>
          </div>
          {materialSeleccionado.densidad && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span className="text-text-muted">Densidad: </span>
              <span className="font-mono tabular-nums font-medium text-text-primary">
                {materialSeleccionado.densidad} kg/m³
              </span>
            </div>
          )}
          {materialSeleccionado.conductividad && (
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span className="text-text-muted">Conductividad: </span>
              <span className="font-mono tabular-nums font-medium text-text-primary">
                {materialSeleccionado.conductividad.toFixed(3)} W/m·K
              </span>
            </div>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border-subtle pt-1">
            <span className="text-text-muted">Categoría: </span>
            <span className="font-medium text-text-primary">
              {materialSeleccionado.categoria}
            </span>
          </div>

          {/* Propiedades específicas de vidrio */}
          {esVidrio && (
            <div className="mt-2 rounded-lg border border-info/30 bg-info/10 p-2">
              <div className="mb-1 text-xs font-medium text-info">
                🔍 Propiedades del vidrio:
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {materialSeleccionado.propiedades?.uValor && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">U-valor:</span>
                    <span className="font-mono tabular-nums font-medium text-text-primary">
                      {materialSeleccionado.propiedades.uValor} W/m²K
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.shgc !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">SHGC:</span>
                    <span className="font-mono tabular-nums font-medium text-text-primary">
                      {materialSeleccionado.propiedades.shgc}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.vt !== undefined && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">VT:</span>
                    <span className="font-mono tabular-nums font-medium text-text-primary">
                      {materialSeleccionado.propiedades.vt}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.tipo && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">Tipo:</span>
                    <span className="font-medium text-text-primary capitalize">
                      {materialSeleccionado.propiedades.tipo}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.gas && (
                  <div className="flex justify-between">
                    <span className="text-text-muted">Gas:</span>
                    <span className="font-medium text-text-primary capitalize">
                      {materialSeleccionado.propiedades.gas}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.lowE !== undefined && (
                  <div className="flex justify-between col-span-2">
                    <span className="text-text-muted">Low-E:</span>
                    <span className="font-medium text-success">
                      {materialSeleccionado.propiedades.lowE
                        ? "✅ Sí"
                        : "❌ No"}
                    </span>
                  </div>
                )}
                {materialSeleccionado.propiedades?.coating &&
                  materialSeleccionado.propiedades.coating !== "none" && (
                    <div className="flex justify-between col-span-2">
                      <span className="text-text-muted">Recubrimiento:</span>
                      <span className="font-medium text-text-primary capitalize">
                        {materialSeleccionado.propiedades.coating}
                      </span>
                    </div>
                  )}
                {materialSeleccionado.propiedades?.seguridad &&
                  materialSeleccionado.propiedades.seguridad !== "none" && (
                    <div className="flex justify-between col-span-2">
                      <span className="text-text-muted">Seguridad:</span>
                      <span className="font-medium text-text-primary capitalize">
                        {materialSeleccionado.propiedades.seguridad}
                      </span>
                    </div>
                  )}
                {materialSeleccionado.propiedades?.altaGanancia && (
                  <div className="flex justify-between col-span-2">
                    <span className="text-text-muted">
                      Alta ganancia solar:
                    </span>
                    <span className="font-medium text-warning">✅ Sí</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {error && (
        <span className="mt-1 flex items-center gap-1 text-sm text-danger">
          ⚠️ {error}
        </span>
      )}
    </div>
  );
}
