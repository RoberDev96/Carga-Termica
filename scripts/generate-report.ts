import fs from "fs";
import path from "path";
import { calculateLoads } from "../src/core/rtsEngine";
import { climaDB } from "../src/core/database";
import { calcularInfiltracion } from "../src/core/infiltrationModel";

const cities = Object.keys(climaDB).slice(0, 20); // limit to first 20 entries for report

const baseConfig = {
  nombreProyecto: "Report - oficina",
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

const results: any[] = [];
for (const c of cities) {
  const clima = (climaDB as any)[c];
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

    results.push({
      city: c,
      climate: clima,
      config: cfg,
      result: res,
      infiltration_m3h: infil.flujoAire,
    });
  } catch (e: any) {
    results.push({ city: c, error: e.message });
  }
}

const outDir = path.join(process.cwd(), "scripts", "output");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const jsonPath = path.join(outDir, "report.json");
fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2));

// also write CSV summary
const csvPath = path.join(outDir, "report_summary.csv");
const csvLines = [
  "city,cooling_kW,cooling_TR,heating_kW,heating_TR,infiltration_m3h",
];
for (const r of results) {
  if (r.error) {
    csvLines.push(`${r.city},ERROR,,,,`);
  } else {
    csvLines.push(
      `${r.city},${(r.result.cooling.watts / 1000).toFixed(2)},${r.result.cooling.TR},${(r.result.heating.watts / 1000).toFixed(2)},${r.result.heating.TR},${r.infiltration_m3h.toFixed(1)}`,
    );
  }
}
fs.writeFileSync(csvPath, csvLines.join("\n"));

console.log("Report written:", jsonPath, csvPath);
