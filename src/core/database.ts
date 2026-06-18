import type { ClimaData, MaterialData } from "./interfaces";
import { getAllMaterialsForDatabase } from "./materialImporter"


export const climaDB: Record<string, ClimaData> = {
  madrid: {
    tempDisenoVerano: 37,
    tempDisenoInvierno: -3,
    radiacionSolar: 280,
    nombre: 'Madrid'
  },
  barcelona: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 1,
    radiacionSolar: 260,
    nombre: 'Barcelona'
  },
  sevilla: {
    tempDisenoVerano: 41,
    tempDisenoInvierno: 2,
    radiacionSolar: 310,
    nombre: 'Sevilla'
  },
  bilbao: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 0,
    radiacionSolar: 230,
    nombre: 'Bilbao'
  },
  valencia: {
    tempDisenoVerano: 35,
    tempDisenoInvierno: 2,
    radiacionSolar: 270,
    nombre: 'Valencia'
  },
  // Agregar más ciudades
  malaga: {
    tempDisenoVerano: 38,
    tempDisenoInvierno: 5,
    radiacionSolar: 290,
    nombre: 'Málaga'
  },
  zaragoza: {
    tempDisenoVerano: 39,
    tempDisenoInvierno: -2,
    radiacionSolar: 275,
    nombre: 'Zaragoza'
  },
  laHabana: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'La Habana'
  },
  pinarDelRio: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 19,
    radiacionSolar: 255,
    nombre: 'Pinar del Río'
  },
  artemisa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 250,
    nombre: 'Artemisa'
  },
  matanzas: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Matanzas'
  },

  // Región Central
  santaClara: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 17,
    radiacionSolar: 255,
    nombre: 'Santa Clara'
  },
  cienfuegos: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 250,
    nombre: 'Cienfuegos'
  },
  camaguey: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: 'Camagüey'
  },
  ciegoDeAvila: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 255,
    nombre: 'Ciego de Ávila'
  },
  sanctiSpiritus: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 250,
    nombre: 'Sancti Spíritus'
  },

  // Región Oriental
  santiagoDeCuba: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 270,
    nombre: 'Santiago de Cuba'
  },
  holguin: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 19,
    radiacionSolar: 265,
    nombre: 'Holguín'
  },
  guantanamo: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 20,
    radiacionSolar: 275,
    nombre: 'Guantánamo'
  },
  lasTunas: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 260,
    nombre: 'Las Tunas'
  },
  bayamo: {
    tempDisenoVerano: 34,
    tempDisenoInvierno: 19,
    radiacionSolar: 265,
    nombre: 'Bayamo'
  },
  manzanillo: {
    tempDisenoVerano: 33,
    tempDisenoInvierno: 19,
    radiacionSolar: 260,
    nombre: 'Manzanillo'
  },
  // En src/core/database.ts

  // ... ciudades existentes

  // === CIUDADES DE LA HABANA (15 municipios) ===
  // Datos climáticos representativos de la capital
  laHabanaCentroHabana: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Centro Habana'
  },
  laHabanaCerro: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Cerro'
  },
  laHabanaPlaza: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Plaza de la Revolución'
  },
  laHabanaPlaya: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: 'Playa'
  },
  laHabanaMarianao: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Marianao'
  },
  laHabanaLaLisa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'La Lisa'
  },
  laHabanaArroyoNaranjo: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Arroyo Naranjo'
  },
  laHabanaBoyeros: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Boyeros'
  },
  laHabanaCotorro: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Cotorro'
  },
  laHabanaSanMiguel: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'San Miguel del Padrón'
  },
  laHabanaDiezOctubre: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Diez de Octubre'
  },
  laHabanaGuanabacoa: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 265,
    nombre: 'Guanabacoa'
  },
  laHabanaHabanaEste: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 270,
    nombre: 'Habana del Este'
  },
  laHabanaHabanaVieja: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Habana Vieja'
  },
  laHabanaRegla: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 18,
    radiacionSolar: 260,
    nombre: 'Regla'
  },

  // === CIUDADES DE MATANZAS (13 municipios) ===
  matanzasMunici: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: 'Matanzas'
  },
  cardenas: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: 'Cárdenas'
  },
  martí: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: 'Martí'
  },
  colón: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Colón'
  },
  perico: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Perico'
  },
  jovellanos: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Jovellanos'
  },
  pedroBetancourt: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Pedro Betancourt'
  },
  limonar: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Limonar'
  },
  unionDeReyes: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 260,
    nombre: 'Unión de Reyes'
  },
  cienagaDeZapata: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 18,
    radiacionSolar: 255,
    nombre: 'Ciénaga de Zapata'
  },
  jagueyGrande: {
    tempDisenoVerano: 32,
    tempDisenoInvierno: 17,
    radiacionSolar: 265,
    nombre: 'Jagüey Grande'
  },
  calimete: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: 'Calimete'
  },
  losArabos: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 16,
    radiacionSolar: 260,
    nombre: 'Los Arabos'
  },
  varadero: {
    tempDisenoVerano: 31,
    tempDisenoInvierno: 21,
    radiacionSolar: 260,
    nombre: 'Varadero'
  },
}

const ashraeMaterials = getAllMaterialsForDatabase();

export const materialesDB: Record<string, MaterialData> = {
  ladrilloHueco: {
    resistenciaTermica: 0.52,
    nombre: 'Ladrillo hueco',
    densidad: 1200,
    calorEspecifico: 840
  },
  hormigon: {
    resistenciaTermica: 0.35,
    nombre: 'Hormigón',
    densidad: 2400,
    calorEspecifico: 880
  },
  aislado: {
    resistenciaTermica: 2.00,
    nombre: 'Muro con aislamiento (lana de roca 5cm)',
    densidad: 40,
    calorEspecifico: 700
  },
  ladrilloMacizo: {
    resistenciaTermica: 0.45,
    nombre: 'Ladrillo macizo',
    densidad: 1800,
    calorEspecifico: 840
  },
  bloqueHormigon: {
    resistenciaTermica: 0.30,
    nombre: 'Bloque de hormigón',
    densidad: 1600,
    calorEspecifico: 880
  },
  madera: {
    resistenciaTermica: 0.80,
    nombre: 'Madera (pane l sándwich)',
    densidad: 500,
    calorEspecifico: 1600
  },
  ...ashraeMaterials
};

// Factores de ganancia solar (W/m²) - ASHRAE valores típicos
export const gananciaSolarPorOrientacionMuros: Record<string, number> = {
  N: 35,
  S: 150,
  E: 180,
  O: 200
};

export const gananciaSolarPorOrientacionVentanas: Record<string, number> = {
  N: 50,
  S: 200,
  E: 220,
  O: 250
};