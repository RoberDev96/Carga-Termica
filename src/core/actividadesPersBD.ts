import type { ActividadType, PersonaHeatData } from "./interfaces";

// Tabla ASHRAE para cargas térmicas de personas
// Basado en ASHRAE Handbook 2021, Chapter 18 [citation:2][citation:6]
export const actividadesDB: Record<ActividadType, PersonaHeatData> = {
  seatedTheater: {
    total: 105,
    sensible: 70,
    latent: 35,
    radiantPercent: 60,
    nombre: "Sentado en teatro (tarde)",
  },
  seatedTheaterNight: {
    total: 115,
    sensible: 75,
    latent: 40,
    radiantPercent: 60,
    nombre: "Sentado en teatro (noche)",
  },
  seatedVeryLight: {
    total: 130,
    sensible: 75,
    latent: 55,
    radiantPercent: 45,
    nombre: "Sentado, trabajo muy liviano (Oficinas, hoteles)",
  },
  moderatelyActive: {
    total: 140,
    sensible: 80,
    latent: 60,
    radiantPercent: 55,
    nombre: "Trabajo oficina moderado",
  },
  standingLightWork: {
    total: 160,
    sensible: 80,
    latent: 80,
    radiantPercent: 50,
    nombre: "De pie, trabajo liviano (Tiendas, retail)",
  },
  walkingStanding: {
    total: 160,
    sensible: 80,
    latent: 80,
    radiantPercent: 58,
    nombre: "Caminando y de pie (Bancos)",
  },
  sedentaryWork: {
    total: 160,
    sensible: 80,
    latent: 80,
    radiantPercent: 80,
    nombre: "Trabajo sedentario (Restaurantes)",
  },
  lightBenchWork: {
    total: 235,
    sensible: 85,
    latent: 150,
    radiantPercent: 60,
    nombre: "Trabajo liviano en banco (Fábricas)",
  },
  moderateDancing: {
    total: 265,
    sensible: 90,
    latent: 175,
    radiantPercent: 49,
    nombre: "Baile moderado (Salón de baile)",
  },
  walking3mph: {
    total: 295,
    sensible: 110,
    latent: 185,
    radiantPercent: 40,
    nombre: "Caminando 4.8 km/h (Fábricas)",
  },
  bowling: {
    total: 440,
    sensible: 175,
    latent: 265,
    radiantPercent: 50,
    nombre: "Bolos (Boleras)",
  },
  heavyWork: {
    total: 475,
    sensible: 180,
    latent: 295,
    radiantPercent: 54,
    nombre: "Trabajo pesado (Fábricas)",
  },
  heavyMachineWork: {
    total: 525,
    sensible: 210,
    latent: 315,
    radiantPercent: 50,
    nombre: "Trabajo pesado con máquinas",
  },
  athletics: {
    total: 585,
    sensible: 210,
    latent: 375,
    radiantPercent: 60,
    nombre: "Atletismo (Gimnasios)",
  },
};

// Valor por defecto para oficina
export const ACTIVIDAD_DEFAULT: ActividadType = "seatedVeryLight";
