import { describe, expect, it, test } from "vitest";
import { calculateLoads } from "../rtsEngine";
import { calcularInfiltracion } from "../infiltrationModel";

test("calculateLoads returns cooling and heating objects with numbers", () => {
  const cfg: any = {
    nombreProyecto: "Test",
    areaMurosNorte: 10,
    areaMurosSur: 10,
    areaMurosEste: 5,
    areaMurosOeste: 5,
    areaVentanasNorte: 2,
    areaVentanasSur: 2,
    areaVentanasEste: 1,
    areaVentanasOeste: 1,
    numPersonas: 2,
    tipoActividad: "seatedVeryLight",
    potenciaLuces: 200,
    potenciaEquipos: 100,
    temperaturaInterior: 24,
    materialMuro: "ladrilloHueco",
    materialVentana: "vidrio_doble_estandar",
    ciudad: "madrid",
    presionAtmosferica: 101.325,
    humedadRelativaExterior: 50,
    humedadRelativaInterior: 50,
    alturaEdificio: 3,
    areaPiso: 50,
    shieldingClass: 3,
    velocidadViento: 3.5,
  };

  const res = calculateLoads(cfg);
  expect(res.cooling.watts).toBeGreaterThanOrEqual(0);
  expect(res.heating.watts).toBeGreaterThanOrEqual(0);
  expect(typeof res.cooling.TR).toBe("number");
});

describe("Hand Calculation Case", () => {
  const config: any = {
    areaMurosNorte: 0,
    areaMurosSur: 15,
    areaMurosEste: 0,
    areaMurosOeste: 0,
    areaVentanasNorte: 0,
    areaVentanasSur: 5,
    areaVentanasEste: 0,
    areaVentanasOeste: 0,
    numPersonas: 2,
    tipoActividad: "seatedVeryLight",
    potenciaLuces: 500,
    potenciaEquipos: 1000,
    temperaturaInterior: 24,
    materialMuro: "ladrilloHueco",
    materialVentana: "vidrio_simple",
    ciudad: "",
    pais: "",
    latitud: 0,
    longitud: 0,
    tempDisenoVerano: 35,
    tempDisenoInvierno: 5,
    radiacionSolar: 260,
    humedadRelativaExterior: 50,
    humedadRelativaInterior: 50,
    presionAtmosferica: 101.325,
    alturaEdificio: 3,
    areaPiso: 25,
    shieldingClass: 3,
    velocidadViento: 3.5,
  };

  it("matches the cooling hand calculation and credits heating gains", () => {
    const result = calculateLoads(config);

    expect(result.cooling.watts).toBeCloseTo(5697, -1);
    expect(result.heating.desglose.solar).toBeLessThan(0);
    expect(result.heating.desglose.cargaSensiblePersonas).toBeLessThan(0);
    expect(result.heating.desglose.cargaLatentePersonas).toBeLessThan(0);
    expect(result.heating.desglose.luces).toBe(-500);
    expect(result.heating.desglose.equipos).toBe(-1000);
    expect(result.heating.watts).toBe(0);
  });

  it("assigns greater wind exposure to lower-numbered shielding classes", () => {
    const common = {
      velocidadViento: 3.5,
      deltaT: 11,
      alturaEdificio: 3,
      areaPiso: 25,
    };
    const unshielded = calcularInfiltracion({ ...common, shieldingClass: 1 });
    const highlyShielded = calcularInfiltracion({
      ...common,
      shieldingClass: 5,
    });

    expect(unshielded.flujoAire).toBeGreaterThan(highlyShielded.flujoAire);
  });

  it("respects zero wind and keeps only the stack contribution", () => {
    const noWindConfig = { ...config, velocidadViento: 0 };
    const noWindLoad = calculateLoads(noWindConfig);
    const noWindFlow = calcularInfiltracion({
      velocidadViento: 0,
      deltaT: 11,
      alturaEdificio: 3,
      areaPiso: 25,
      shieldingClass: 3,
    });
    const stackFactor = 0.0065 * Math.sqrt(3);
    const expectedStackFlow = 25 * 0.0008 * stackFactor * Math.sqrt(11) * 3600;

    expect(noWindFlow.flujoAire).toBeCloseTo(expectedStackFlow, 8);
    expect(noWindLoad.cooling.watts).toBeLessThan(
      calculateLoads(config).cooling.watts,
    );
  });

  it("accepts 0 °C as the winter exterior design temperature", () => {
    const heatingConfig = {
      ...config,
      tempDisenoInvierno: 0,
      numPersonas: 2,
      potenciaLuces: 100,
      potenciaEquipos: 0,
    };
    const result = calculateLoads(heatingConfig);

    expect(result.heating.watts).toBeGreaterThan(0);
    expect(result.heating.desglose.cargaSensiblePersonas).toBeLessThan(0);
    expect(result.heating.desglose.luces).toBeLessThan(0);
  });

  it("returns zero infiltration latent load when outdoor air is drier", () => {
    const dryOutdoorConfig = {
      ...config,
      tempDisenoVerano: 24,
      humedadRelativaExterior: 30,
      humedadRelativaInterior: 50,
    };
    const result = calculateLoads(dryOutdoorConfig);

    expect(result.cooling.desglose.cargaLatenteInfiltracion).toBe(0);
  });
});
