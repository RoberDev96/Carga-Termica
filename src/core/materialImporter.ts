import materialsASHRAE from './materialsASHRAE.json';
import type { MaterialData } from './interfaces';

export interface MaterialASHRAE {
  nombre: string;
  densidad: number | null;
  calorEspecifico: number | null;
  conductividad: number | null;
  resistencia: number | null;
  espesor_mm: number | null;
  categoria: string;
}

export interface MaterialASHRAEWithId extends MaterialASHRAE {
  id: string;
}

// Función para importar un material específico
export function getMaterialASHRAE(id: string): MaterialASHRAE | null {
  for (const category of Object.values(materialsASHRAE.categories)) {
    const materials = category.materials as Record<string, MaterialASHRAE>;
    if (id in materials) {
      return materials[id];
    }
  }
  return null;
}

// Función para obtener todos los materiales de una categoría
export function getMaterialsByCategory(categoria: string): MaterialASHRAEWithId[] {
  const result: MaterialASHRAEWithId[] = [];
  for (const [catKey, catValue] of Object.entries(materialsASHRAE.categories)) {
    if (catKey === categoria) {
      const materials = catValue.materials as Record<string, MaterialASHRAE>;
      for (const [id, material] of Object.entries(materials)) {
        result.push({ ...material, id });
      }
    }
  }
  return result;
}

// Función para convertir MaterialASHRAE al formato de tu database.ts
export function toDatabaseFormat(material: MaterialASHRAE): MaterialData {
  // Calcular resistencia térmica a partir de conductividad y espesor
  let resistenciaTermica = material.resistencia;
  
  if (!resistenciaTermica && material.conductividad && material.espesor_mm) {
    // R = t / k (t en metros)
    resistenciaTermica = (material.espesor_mm / 1000) / material.conductividad;
  }
  
  if (!resistenciaTermica) {
    // Valor por defecto si no se puede calcular
    resistenciaTermica = 0.5;
  }

  return {
    nombre: material.nombre,
    resistenciaTermica: resistenciaTermica,
    densidad: material.densidad || undefined,
    calorEspecifico: material.calorEspecifico || undefined,
  };
}

// Función para obtener todos los materiales en formato database
export function getAllMaterialsForDatabase(): Record<string, MaterialData> {
  const result: Record<string, MaterialData> = {};
  
  for (const category of Object.values(materialsASHRAE.categories)) {
    const materials = category.materials as Record<string, MaterialASHRAE>;
    for (const [id, material] of Object.entries(materials)) {
      const dbFormat = toDatabaseFormat(material);
      // Mantener el nombre original del material
      result[id] = {
        ...dbFormat,
        categoria: material.categoria,
        // Guardar propiedades adicionales
        conductividad: material.conductividad ?? undefined,
        espesor_mm: material.espesor_mm ?? undefined,
      };
    }
  }
  
  return result;
}
