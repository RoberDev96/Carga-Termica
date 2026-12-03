import { materialesDB } from "../../../../core/database";

export interface MaterialOption {
  id: string;
  nombre: string;
  categoria: string;
  resistenciaTermica: number;
  densidad?: number;
  conductividad?: number;
  propiedades?: {
    uValor?: number;
    shgc?: number;
    vt?: number;
    tipo?: string;
    gas?: string;
    lowE?: boolean;
    coating?: string;
    seguridad?: string;
    altaGanancia?: boolean;
  };
}

const CATEGORY_LABELS: Record<string, string> = {
  insulation: "Aislamientos",
  masonry: "Mampostería",
  concrete: "Hormigones",
  wood: "Maderas",
  plaster: "Yesos y Revoques",
  roofing: "Cubiertas",
  flooring: "Pavimentos",
  metals: "Metales",
  stone: "Piedras",
};

const inferLocalCategory = (id: string, nombre: string) => {
  const text = `${id} ${nombre}`.toLowerCase();

  if (text.includes("vidrio")) return "Vidrios";
  if (text.includes("aisla") || text.includes("lana")) return "Aislamientos";
  if (
    text.includes("hormigon") ||
    text.includes("hormigón") ||
    text.includes("concreto")
  )
    return "Hormigones";
  if (text.includes("ladrillo") || text.includes("bloque"))
    return "Mampostería";
  if (text.includes("madera")) return "Maderas";

  return "Otros";
};

const normalizeCategory = (
  categoria: string | undefined,
  id: string,
  nombre: string,
) => {
  if (!categoria) return inferLocalCategory(id, nombre);
  return CATEGORY_LABELS[categoria] || categoria;
};

export function useMaterials() {
  // Agrupar materiales por categoría
  const materialesAgrupados = Object.entries(materialesDB).reduce(
    (acc, [id, material]) => {
      const categoria = normalizeCategory(
        material.categoria,
        id,
        material.nombre,
      );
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
        propiedades: material.propiedades,
      });
      return acc;
    },
    {} as Record<string, MaterialOption[]>,
  );

  // Ordenar categorías
  const categoriasOrdenadas = Object.keys(materialesAgrupados).sort((a, b) => {
    const ordenPrioridad: Record<string, number> = {
      Aislamientos: 1,
      Mampostería: 2,
      Hormigones: 3,
      Maderas: 4,
      "Yesos y Revoques": 5,
      Cubiertas: 6,
      Pavimentos: 7,
      Metales: 8,
      Piedras: 9,
      Otros: 10,
    };
    return (ordenPrioridad[a] || 99) - (ordenPrioridad[b] || 99);
  });

  // Obtener todos los materiales como lista plana para el selector
  const todosLosMateriales = Object.entries(materialesDB).map(
    ([id, material]) => ({
      id,
      nombre: material.nombre,
      categoria: normalizeCategory(material.categoria, id, material.nombre),
      resistenciaTermica: material.resistenciaTermica,
      densidad: material.densidad,
      conductividad: material.conductividad,
    }),
  );

  return {
    materialesAgrupados,
    categoriasOrdenadas,
    todosLosMateriales,
  };
}
