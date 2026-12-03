import type { ClimaData, MaterialData } from "./interfaces";
import { getAllMaterialsForDatabase } from "./materialImporter";

export const climaDB: Record<string, ClimaData> = {
  madrid: {
    tempDisenoVerano: 37,
    tempDisenoInvierno: -3,
    radiacionSolar: 280,
    nombre: "Madrid",
  },
  barcelona: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 1,
    radiacionSolar: 260,
    nombre: "Barcelona",
  },
  sevilla: {
    tempDisenoVerano: 41,
    tempDisenoInvierno: 2,
    radiacionSolar: 310,
    nombre: "Sevilla",
  },
  bilbao: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 2,
    radiacionSolar: 230,
    nombre: "Bilbao",
  },
  valencia: {
    tempDisenoVerano: 35,
    tempDisenoInvierno: 2,
    radiacionSolar: 270,
    nombre: "Valencia",
  },
  // Agregar más ciudades
  malaga: {
    tempDisenoVerano: 38,
    tempDisenoInvierno: 5,
    radiacionSolar: 290,
    nombre: "Málaga",
  },
  zaragoza: {
    tempDisenoVerano: 39,
    tempDisenoInvierno: -2,
    radiacionSolar: 275,
    nombre: "Zaragoza",
  },
  laHabana: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "La Habana",
  },
  pinarDelRio: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 19,
    radiacionSolar: 255,
    nombre: "Pinar del Río",
  },
  artemisa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 250,
    nombre: "Artemisa",
  },
  matanzas: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Matanzas",
  },

  // Región Central
  santaClara: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 17,
    radiacionSolar: 255,
    nombre: "Santa Clara",
  },
  cienfuegos: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 250,
    nombre: "Cienfuegos",
  },
  camaguey: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: "Camagüey",
  },
  ciegoDeAvila: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 255,
    nombre: "Ciego de Ávila",
  },
  sanctiSpiritus: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 250,
    nombre: "Sancti Spíritus",
  },

  // Región Oriental
  santiagoDeCuba: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 270,
    nombre: "Santiago de Cuba",
  },
  holguin: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 19,
    radiacionSolar: 265,
    nombre: "Holguín",
  },
  guantanamo: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 20,
    radiacionSolar: 275,
    nombre: "Guantánamo",
  },
  lasTunas: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 260,
    nombre: "Las Tunas",
  },
  bayamo: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 19,
    radiacionSolar: 265,
    nombre: "Bayamo",
  },
  manzanillo: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 260,
    nombre: "Manzanillo",
  },
  // En src/core/database.ts

  // ... ciudades existentes

  // === CIUDADES DE LA HABANA (15 municipios) ===
  // Datos climáticos representativos de la capital
  laHabanaCentroHabana: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Centro Habana",
  },
  laHabanaCerro: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Cerro",
  },
  laHabanaPlaza: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Plaza de la Revolución",
  },
  laHabanaPlaya: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: "Playa",
  },
  laHabanaMarianao: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Marianao",
  },
  laHabanaLaLisa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "La Lisa",
  },
  laHabanaArroyoNaranjo: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Arroyo Naranjo",
  },
  laHabanaBoyeros: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Boyeros",
  },
  laHabanaCotorro: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Cotorro",
  },
  laHabanaSanMiguel: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "San Miguel del Padrón",
  },
  laHabanaDiezOctubre: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Diez de Octubre",
  },
  laHabanaGuanabacoa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: "Guanabacoa",
  },
  laHabanaHabanaEste: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 270,
    nombre: "Habana del Este",
  },
  laHabanaHabanaVieja: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Habana Vieja",
  },
  laHabanaRegla: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: "Regla",
  },

  // === CIUDADES DE MATANZAS (13 municipios) ===
  matanzasMunici: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: "Matanzas",
  },
  cardenas: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: "Cárdenas",
  },
  martí: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: "Martí",
  },
  colón: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Colón",
  },
  perico: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Perico",
  },
  jovellanos: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Jovellanos",
  },
  pedroBetancourt: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Pedro Betancourt",
  },
  limonar: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Limonar",
  },
  unionDeReyes: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: "Unión de Reyes",
  },
  cienagaDeZapata: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 18,
    radiacionSolar: 255,
    nombre: "Ciénaga de Zapata",
  },
  jagueyGrande: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: "Jagüey Grande",
  },
  calimete: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: "Calimete",
  },
  losArabos: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: "Los Arabos",
  },
  varadero: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 21,
    radiacionSolar: 260,
    nombre: "Varadero",
  },
};

const ashraeMaterials = getAllMaterialsForDatabase();

export const materialesDB: Record<string, MaterialData> = {
  ladrilloHueco: {
    resistenciaTermica: 0.52,
    nombre: "Ladrillo hueco",
    densidad: 1200,
    calorEspecifico: 840,
  },
  hormigon: {
    resistenciaTermica: 0.35,
    nombre: "Hormigón",
    densidad: 2400,
    calorEspecifico: 880,
  },
  aislado: {
    resistenciaTermica: 2.0,
    nombre: "Muro con aislamiento (lana de roca 5cm)",
    densidad: 40,
    calorEspecifico: 700,
  },
  ladrilloMacizo: {
    resistenciaTermica: 0.45,
    nombre: "Ladrillo macizo",
    densidad: 1800,
    calorEspecifico: 840,
  },
  bloqueHormigon: {
    resistenciaTermica: 0.3,
    nombre: "Bloque de hormigón",
    densidad: 1600,
    calorEspecifico: 880,
  },
  madera: {
    resistenciaTermica: 0.8,
    nombre: "Madera (pane l sándwich)",
    densidad: 500,
    calorEspecifico: 1600,
  },

  vidrio_simple: {
    nombre: "Vidrio simple 4mm (U=5.8)",
    resistenciaTermica: 0.017, // R = t/k, 4mm/1.0 = 0.004, con resistencias superficiales no incluidas
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 1.0,
    espesor_mm: 4,
    categoria: "Vidrios",
    propiedades: {
      uValor: 5.8,
      shgc: 0.87,
      vt: 0.9,
      tipo: "simple",
    },
  },

  // 2. Vidrio doble estándar (aire)
  vidrio_doble_estandar: {
    nombre: "Doble vidrio 4/12/4 - aire (U=2.8)",
    resistenciaTermica: 0.36, // R = 1/2.8 = 0.357
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.9,
    espesor_mm: 20, // 4 + 12 + 4
    categoria: "Vidrios",
    propiedades: {
      uValor: 2.8,
      shgc: 0.76,
      vt: 0.81,
      tipo: "doble",
      gas: "aire",
    },
  },

  // 3. Vidrio doble Low-E (argón)
  vidrio_doble_lowe_argon: {
    nombre: "Doble vidrio Low-E 4/16/4 - argón (U=1.6)",
    resistenciaTermica: 0.625, // R = 1/1.6
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.8,
    espesor_mm: 24,
    categoria: "Vidrios",
    propiedades: {
      uValor: 1.6,
      shgc: 0.7,
      vt: 0.75,
      tipo: "doble",
      gas: "argon",
      lowE: true,
    },
  },

  // 4. Vidrio doble Low-E (argón) alto rendimiento
  vidrio_doble_lowe_argon_hp: {
    nombre: "Doble vidrio Low-E 4/16/4 - argón (U=1.4)",
    resistenciaTermica: 0.714, // R = 1/1.4
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.7,
    espesor_mm: 24,
    categoria: "Vidrios",
    propiedades: {
      uValor: 1.4,
      shgc: 0.65,
      vt: 0.72,
      tipo: "doble",
      gas: "argon",
      lowE: true,
    },
  },

  // 5. Vidrio triple estándar (aire)
  vidrio_triple_estandar: {
    nombre: "Triple vidrio 4/12/4/12/4 - aire (U=1.8)",
    resistenciaTermica: 0.555, // R = 1/1.8
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.85,
    espesor_mm: 36,
    categoria: "Vidrios",
    propiedades: {
      uValor: 1.8,
      shgc: 0.68,
      vt: 0.73,
      tipo: "triple",
      gas: "aire",
    },
  },

  // 6. Vidrio triple Low-E (argón)
  vidrio_triple_lowe_argon: {
    nombre: "Triple vidrio Low-E 4/12/4/12/4 - argón (U=1.1)",
    resistenciaTermica: 0.909, // R = 1/1.1
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.65,
    espesor_mm: 36,
    categoria: "Vidrios",
    propiedades: {
      uValor: 1.1,
      shgc: 0.6,
      vt: 0.68,
      tipo: "triple",
      gas: "argon",
      lowE: true,
    },
  },

  // 7. Vidrio triple Low-E (kriptón) - máximo rendimiento
  vidrio_triple_lowe_krypton: {
    nombre: "Triple vidrio Low-E 4/12/4/12/4 - kriptón (U=0.8)",
    resistenciaTermica: 1.25, // R = 1/0.8
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.5,
    espesor_mm: 36,
    categoria: "Vidrios",
    propiedades: {
      uValor: 0.8,
      shgc: 0.55,
      vt: 0.65,
      tipo: "triple",
      gas: "krypton",
      lowE: true,
    },
  },

  // 8. Vidrio control solar (reflectante)
  vidrio_control_solar: {
    nombre: "Vidrio control solar reflectante (U=2.0)",
    resistenciaTermica: 0.5,
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.8,
    espesor_mm: 20,
    categoria: "Vidrios",
    propiedades: {
      uValor: 2.0,
      shgc: 0.4,
      vt: 0.5,
      tipo: "doble",
      gas: "aire",
      coating: "reflectante",
    },
  },

  // 9. Vidrio control solar (absorbente/tintado)
  vidrio_absorbente: {
    nombre: "Vidrio control solar tintado (U=2.2)",
    resistenciaTermica: 0.455,
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.85,
    espesor_mm: 20,
    categoria: "Vidrios",
    propiedades: {
      uValor: 2.2,
      shgc: 0.55,
      vt: 0.6,
      tipo: "doble",
      gas: "aire",
      coating: "absorbente",
    },
  },

  // 10. Vidrio templado (seguridad)
  vidrio_templado: {
    nombre: "Vidrio templado 4mm (U=5.8)",
    resistenciaTermica: 0.017,
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 1.0,
    espesor_mm: 4,
    categoria: "Vidrios",
    propiedades: {
      uValor: 5.8,
      shgc: 0.84,
      vt: 0.88,
      tipo: "simple",
      seguridad: "templado",
    },
  },

  // 11. Vidrio laminado (seguridad acústica)
  vidrio_laminado: {
    nombre: "Vidrio laminado 4/0.76/4 (U=5.8)",
    resistenciaTermica: 0.017,
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 1.0,
    espesor_mm: 8.76,
    categoria: "Vidrios",
    propiedades: {
      uValor: 5.8,
      shgc: 0.82,
      vt: 0.86,
      tipo: "laminado",
      seguridad: "laminado",
    },
  },

  // 12. Vidrio de alta ganancia solar (climas fríos)
  vidrio_alta_ganancia: {
    nombre: "Vidrio alta ganancia solar (U=1.8)",
    resistenciaTermica: 0.555,
    densidad: 2500,
    calorEspecifico: 840,
    conductividad: 0.8,
    espesor_mm: 24,
    categoria: "Vidrios",
    propiedades: {
      uValor: 1.8,
      shgc: 0.78,
      vt: 0.82,
      tipo: "doble",
      gas: "argon",
      lowE: true,
      altaGanancia: true,
    },
  },
  ...ashraeMaterials,
};

// Factores de ganancia solar (W/m²) - ASHRAE valores típicos
export const gananciaSolarPorOrientacionMuros: Record<string, number> = {
  N: 35,
  S: 150,
  E: 180,
  O: 200,
};

export const gananciaSolarPorOrientacionVentanas: Record<string, number> = {
  N: 50,
  S: 200,
  E: 220,
  O: 250,
};
