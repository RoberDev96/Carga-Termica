import { calculateLoads } from "../src/core/rtsEngine";

const tests = [
  {
    name: "Small office - Madrid",
    config: {
      nombreProyecto: "Oficina pequeña",
      areaMurosNorte: 30,
      areaMurosSur: 20,
      areaMurosEste: 15,
      areaMurosOeste: 15,
      areaVentanasNorte: 5,
      areaVentanasSur: 4,
      areaVentanasEste: 3,
      areaVentanasOeste: 3,
      numPersonas: 8,
      tipoActividad: "seatedVeryLight",
      potenciaLuces: 600,
      potenciaEquipos: 800,
      temperaturaInterior: 24,
      materialMuro: "ladrilloHueco",
      materialVentana: "vidrio_doble_estandar",
      ciudad: "madrid",
      pais: "es",
      latitud: 40.4,
      longitud: -3.7,
      tempDisenoVerano: 37,
      tempDisenoInvierno: -3,
      radiacionSolar: 280,
      humedadRelativaExterior: 40,
      presionAtmosferica: 101.325,
      humedadRelativaInterior: 50,
      alturaEdificio: 3,
      areaPiso: 80,
      shieldingClass: 3,
      velocidadViento: 3.5,
    },
  },
  {
    name: "Residential - Habana",
    config: {
      nombreProyecto: "Casa",
      areaMurosNorte: 50,
      areaMurosSur: 40,
      areaMurosEste: 30,
      areaMurosOeste: 30,
      areaVentanasNorte: 10,
      areaVentanasSur: 8,
      areaVentanasEste: 6,
      areaVentanasOeste: 6,
      numPersonas: 4,
      tipoActividad: "seatedVeryLight",
      potenciaLuces: 400,
      potenciaEquipos: 500,
      temperaturaInterior: 24,
      materialMuro: "ladrilloHueco",
      materialVentana: "vidrio_simple",
      ciudad: "laHabana",
      pais: "cu",
      latitud: 23.1,
      longitud: -82.4,
      tempDisenoVerano: 32,
      tempDisenoInvierno: 18,
      radiacionSolar: 260,
      humedadRelativaExterior: 70,
      presionAtmosferica: 101.325,
      humedadRelativaInterior: 60,
      alturaEdificio: 3,
      areaPiso: 120,
      shieldingClass: 5,
      velocidadViento: 4,
    },
  },
];

for (const t of tests) {
  try {
    console.log("--- Test:", t.name);
    const out = calculateLoads(t.config as any);
    console.log(JSON.stringify(out, null, 2));
  } catch (e) {
    console.error("Error in test", t.name, e);
  }
}
