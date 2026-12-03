import { calculateLoads } from "../src/core/rtsEngine";
import { climaDB } from "../src/core/database";
import { calcularInfiltracion } from "../src/core/infiltrationModel";

const cities = [
  "madrid",
  "sevilla",
  "valencia",
  "bilbao",
  "laHabana",
  "santiagoDeCuba",
];

const baseConfig = {
  nombreProyecto: "Batch test - oficina",
  areaMurosNorte: 40,
  areaMurosSur: 30,
  areaMurosEste: 20,
  areaMurosOeste: 20,
  areaVentanasNorte: 8,
  areaVentanasSur: 6,
  areaVentanasEste: 5,
  areaVentanasOeste: 5,
  numPersonas: 10,
  tipoActividad: "seatedVeryLight",
  potenciaLuces: 800,
  potenciaEquipos: 1200,
  temperaturaInterior: 24,
  materialMuro: "ladrilloHueco",
  materialVentana: "vidrio_doble_estandar",
  presionAtmosferica: 101.325,
  humedadRelativaExterior: 50,
  humedadRelativaInterior: 50,
  alturaEdificio: 3,
  areaPiso: 120,
  shieldingClass: 3,
  velocidadViento: 3.5,
};

console.log(
  "City, Cooling kW, Cooling TR, Heating kW, Heating TR, Infiltration m3/h",
);

for (const c of cities) {
  const clima = climaDB[c];
  if (!clima) continue;

  const cfg = {
    ...baseConfig,
    ciudad: c,
    tempDisenoVerano: clima.tempDisenoVerano,
    tempDisenoInvierno: clima.tempDisenoInvierno,
    radiacionSolar: clima.radiacionSolar,
  };
  try {
    const res = calculateLoads(cfg as any);
    // Recalculate infiltration flow for reporting
    const deltaTcool =
      (res.cooling.detalles.tempExterior as number) -
      baseConfig.temperaturaInterior;
    const infil = calcularInfiltracion({
      velocidadViento: baseConfig.velocidadViento,
      deltaT: Math.abs(deltaTcool),
      alturaEdificio: baseConfig.alturaEdificio,
      areaPiso: baseConfig.areaPiso,
      shieldingClass: baseConfig.shieldingClass,
    });

    console.log(
      `${c}, ${(res.cooling.watts / 1000).toFixed(2)}, ${res.cooling.TR}, ${(res.heating.watts / 1000).toFixed(2)}, ${res.heating.TR}, ${infil.flujoAire.toFixed(1)}`,
    );
  } catch (e: any) {
    console.log(`${c}, ERROR: ${e.message}`);
  }
}
