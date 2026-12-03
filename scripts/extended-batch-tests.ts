import { calculateLoads } from "../src/core/rtsEngine";
import { climaDB } from "../src/core/database";
import { calcularInfiltracion } from "../src/core/infiltrationModel";

const materials = ["ladrilloHueco", "cemento", "madera"];
const occupancies = ["seatedVeryLight", "standingLight"];

const base = {
  areaMurosNorte: 40,
  areaMurosSur: 30,
  areaMurosEste: 20,
  areaMurosOeste: 20,
  areaVentanasNorte: 8,
  areaVentanasSur: 6,
  areaVentanasEste: 5,
  areaVentanasOeste: 5,
  numPersonas: 10,
  potenciaLuces: 800,
  potenciaEquipos: 1200,
  temperaturaInterior: 24,
  presionAtmosferica: 101.325,
  humedadRelativaExterior: 50,
  humedadRelativaInterior: 50,
  alturaEdificio: 3,
  areaPiso: 120,
  shieldingClass: 3,
  velocidadViento: 3.5,
};

const cities = ["madrid", "sevilla", "laHabana"];

const out: any[] = [];
for (const c of cities) {
  const clima = (climaDB as any)[c];
  for (const m of materials) {
    for (const o of occupancies) {
      const cfg: any = {
        ...base,
        ciudad: c,
        materialMuro: m,
        tipoActividad: o,
        tempDisenoVerano: clima.tempDisenoVerano,
        tempDisenoInvierno: clima.tempDisenoInvierno,
        radiacionSolar: clima.radiacionSolar,
      };
      const res = calculateLoads(cfg);
      out.push({
        city: c,
        material: m,
        occupancy: o,
        cooling_kW: (res.cooling.watts / 1000).toFixed(2),
        heating_kW: (res.heating.watts / 1000).toFixed(2),
      });
    }
  }
}

console.table(out);
