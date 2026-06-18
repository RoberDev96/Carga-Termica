import { materialesDB } from '../../../../core/database';

export interface MaterialOption {
  id: string;
  nombre: string;
  categoria: string;
  resistenciaTermica: number;
  densidad?: number;
  conductividad?: number;
}

export function useMaterials() {
  // Agrupar materiales por categoría
  const materialesAgrupados = Object.entries(materialesDB).reduce(
    (acc, [id, material]) => {
      const categoria = material.categoria || 'Otros';
      if (!acc[categoria]) {
        acc[categoria] = [];
      }
      acc[categoria].push({
        id,
        nombre: material.nombre,
        categoria,
        resistenciaTermica: material.resistenciaTermica,
        densidad: material.densidad,
        conductividad: material.conductividad,
      });
      return acc;
    },
    {} as Record<string, MaterialOption[]>
  );

  // Ordenar categorías
  const categoriasOrdenadas = Object.keys(materialesAgrupados).sort((a, b) => {
    const ordenPrioridad: Record<string, number> = {
      'Aislamientos': 1,
      'Mampostería': 2,
      'Hormigones': 3,
      'Maderas': 4,
      'Yesos y Revoques': 5,
      'Cubiertas': 6,
      'Pavimentos': 7,
      'Metales': 8,
      'Piedras': 9,
      'Otros': 10,
    };
    return (ordenPrioridad[a] || 99) - (ordenPrioridad[b] || 99);
  });

  // Obtener todos los materiales como lista plana para el selector
  const todosLosMateriales = Object.entries(materialesDB).map(([id, material]) => ({
    id,
    nombre: material.nombre,
    categoria: material.categoria || 'Otros',
    resistenciaTermica: material.resistenciaTermica,
    densidad: material.densidad,
    conductividad: material.conductividad,
  }));

  return {
    materialesAgrupados,
    categoriasOrdenadas,
    todosLosMateriales,
  };
}
