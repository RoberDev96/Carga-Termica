import { actividadesDB } from "./actividadesPersBD";
import { Rse, Rsi, DEFAULT_VALUES } from "./constants";
import {
  climaDB,
  gananciaSolarPorOrientacionMuros,
  gananciaSolarPorOrientacionVentanas,
  materialesDB,
} from "./database";
import { calcularInfiltracion } from "./infiltrationModel";
import type { ShieldingClass } from "./infiltrationModel";

import type { BuildingConfig } from "./interfaces";
import { calcCargaLatenteInfiltracion } from "./latentLoad";

export function calcularUValor(resistenciaTermica: number): number {
  // U = 1 / (Rsi + R_material + Rse)
  // Calcula la transmitancia térmica (W/m²K) a partir de la resistencia del material
  const result = 1 / (Rsi + resistenciaTermica + Rse);

  return result;
}

export function calculateCoolingLoad(config: BuildingConfig) {
  const {
    areaMurosEste,
    areaMurosNorte,
    areaMurosOeste,
    areaMurosSur,
    areaVentanasEste,
    areaVentanasNorte,
    areaVentanasOeste,
    areaVentanasSur,
    ciudad,
    numPersonas,
    potenciaEquipos,
    potenciaLuces,
    temperaturaInterior,
    materialMuro,
    materialVentana,
    radiacionSolar,
    tempDisenoVerano,
    tipoActividad,
    humedadRelativaExterior,
    humedadRelativaInterior,
    presionAtmosferica,
    alturaEdificio,
    areaPiso,
    shieldingClass,
    velocidadViento,
  } = config;

  const {
    factorSeguridad,
    factorSombreado,
    factorUVentana,
    factorGananciaSolarMuros,
    factorGananciaSolarVentanas,
  } = DEFAULT_VALUES;

  //Validaccion del clima
  let tempExterior = tempDisenoVerano;

  if (tempExterior == null && ciudad) {
    const datosClimaLocal = climaDB[ciudad.toLowerCase()];
    if (datosClimaLocal) {
      tempExterior = datosClimaLocal.tempDisenoVerano;
    }
  }

  if (tempExterior == null) {
    throw new Error(
      `No se encuentran los datos climaticos para la ciudad ${ciudad}`,
    );
  }

  const materialMuroData = materialesDB[materialMuro];

  if (!materialMuroData) {
    throw new Error(`Material "${materialMuroData}" no encontrado`);
  }

  const materialVentanaData = materialesDB[materialVentana];
  if (!materialVentanaData) {
    throw new Error(
      `Material para ventanas "${materialVentana}" no encontrado`,
    );
  }

  const UValorMuros = calcularUValor(materialMuroData.resistenciaTermica);

  let UValorVentanas: number;

  if (materialVentanaData.resistenciaTermica) {
    // Usar la resistencia térmica del material
    UValorVentanas = 1 / (Rsi + materialVentanaData.resistenciaTermica + Rse);
  } else if (
    materialVentanaData.conductividad &&
    materialVentanaData.espesor_mm
  ) {
    // Calcular R a partir de conductividad y espesor
    const resistencia =
      materialVentanaData.espesor_mm / 1000 / materialVentanaData.conductividad;
    UValorVentanas = 1 / (Rsi + resistencia + Rse);
  } else {
    // Fallback: usar factorUVentana de DEFAULT_VALUES
    UValorVentanas = factorUVentana;
  }

  //  Áreas totales para transmisión
  const areaMurosTotal =
    areaMurosNorte + areaMurosSur + areaMurosEste + areaMurosOeste;
  const areaVentanasTotal =
    areaVentanasNorte + areaVentanasSur + areaVentanasEste + areaVentanasOeste;

  //  Carga por transmisión (NO depende de orientación)
  const deltaT = tempExterior - temperaturaInterior;
  const cargaTransmisionMuros = areaMurosTotal * UValorMuros * deltaT;
  const cargaTransmisionVentanas = areaVentanasTotal * UValorVentanas * deltaT;

  //  Ganancia solar por muros (depende de orientación)

  const gananciaMurosNorte =
    areaMurosNorte *
    gananciaSolarPorOrientacionMuros.N *
    factorSombreado *
    factorGananciaSolarMuros;
  const gananciaMurosSur =
    areaMurosSur *
    gananciaSolarPorOrientacionMuros.S *
    factorSombreado *
    factorGananciaSolarMuros;
  const gananciaMurosEste =
    areaMurosEste *
    gananciaSolarPorOrientacionMuros.E *
    factorSombreado *
    factorGananciaSolarMuros;
  const gananciaMurosOeste =
    areaMurosOeste *
    gananciaSolarPorOrientacionMuros.O *
    factorSombreado *
    factorGananciaSolarMuros;

  const gananciaSolarMurosTotal =
    gananciaMurosEste +
    gananciaMurosNorte +
    gananciaMurosOeste +
    gananciaMurosSur;

  //  Ganancia solar por ventanas (depende de orientación)

  const gananciaVentanasNorte =
    areaVentanasNorte *
    gananciaSolarPorOrientacionVentanas.N *
    factorSombreado *
    factorGananciaSolarVentanas;
  const gananciaVentanasSur =
    areaVentanasSur *
    gananciaSolarPorOrientacionVentanas.S *
    factorSombreado *
    factorGananciaSolarVentanas;
  const gananciaVentanasEste =
    areaVentanasEste *
    gananciaSolarPorOrientacionVentanas.E *
    factorSombreado *
    factorGananciaSolarVentanas;
  const gananciaVentanasOeste =
    areaVentanasOeste *
    gananciaSolarPorOrientacionVentanas.O *
    factorSombreado *
    factorGananciaSolarVentanas;

  const gananciaSolarVentanasTotal =
    gananciaVentanasNorte +
    gananciaVentanasSur +
    gananciaVentanasEste +
    gananciaVentanasOeste;

  //  Total carga solar
  const cargaSolarTotal = gananciaSolarMurosTotal + gananciaSolarVentanasTotal;

  //Carga por Personas
  const actiPersona = actividadesDB[tipoActividad ?? "seatedVeryLight"];
  const cargaSensiblePersona = numPersonas * actiPersona.sensible;
  const cargaLatentePersona = numPersonas * actiPersona.latent;
  const cargaPersonas = cargaSensiblePersona + cargaLatentePersona;

  const cargaParcial =
    cargaTransmisionMuros +
    cargaTransmisionVentanas +
    cargaSolarTotal +
    cargaPersonas +
    potenciaLuces +
    potenciaEquipos;

  // Infiltracion
  const infiltracionParams = {
    velocidadViento: velocidadViento ?? 3.5,
    deltaT: Math.abs(deltaT),
    alturaEdificio: alturaEdificio ?? 3.0,
    areaPiso: areaPiso ?? 100,
    shieldingClass: (shieldingClass as ShieldingClass) ?? 3,
  };

  const { flujoAire } = calcularInfiltracion(infiltracionParams);

  // Carga sensible por infiltración calculada a partir del flujo másico de aire
  // m_dot (kg/s) * Cp (J/kgK) * |ΔT|
  const tempKelvin = temperaturaInterior + 273.15;
  const densidadAire = (presionAtmosferica ?? 101.325) / (0.287 * tempKelvin);
  const flujoMasico = (flujoAire / 3600) * densidadAire; // kg/s
  const Cp = 1005; // J/kgK
  const cargaInfiltracion = flujoMasico * Cp * Math.abs(deltaT);

  const cargaLatenteInfiltracion = calcCargaLatenteInfiltracion({
    tempExterior: tempExterior,
    humedadRelativaExterior: humedadRelativaExterior ?? 65,
    presionAtmosferica: presionAtmosferica ?? 101.325,
    tempInterior: temperaturaInterior,
    humedadRelativaInterior: humedadRelativaInterior ?? 50,
    flujoAireInfiltrado: flujoAire,
  });

  const cargaTotal =
    cargaParcial + cargaInfiltracion + cargaLatenteInfiltracion;

  const totalFs = Math.max(0, Math.ceil(cargaTotal * (1 + factorSeguridad)));

  const Btu = Math.ceil(totalFs * 3.412);

  const TR = Btu / 12000;

  return {
    watts: totalFs,
    btuH: Btu,
    TR: parseFloat(TR.toFixed(2)),
    desglose: {
      transmision: Math.ceil(cargaTransmisionMuros + cargaTransmisionVentanas),
      solar: Math.ceil(cargaSolarTotal),
      cargaSensiblePersonas: Math.ceil(cargaSensiblePersona),
      cargaLatentePersonas: Math.ceil(cargaLatentePersona),
      cargaLatenteInfiltracion: Math.ceil(cargaLatenteInfiltracion),
      luces: potenciaLuces,
      equipos: potenciaEquipos,
      infiltracion: Math.ceil(cargaInfiltracion),
    },
    detalles: {
      uValor: parseFloat(UValorMuros.toFixed(3)),
      deltaT: parseFloat(deltaT.toFixed(1)),
      tempExterior: tempExterior,
      radiacionSolar: radiacionSolar,
      uMuro: parseFloat(UValorMuros.toFixed(3)),
      uVentana: parseFloat(UValorVentanas.toFixed(3)),
    },
  };
}

export function calculateHeatingLoad(config: BuildingConfig) {
  const {
    areaMurosEste,
    areaMurosNorte,
    areaMurosOeste,
    areaMurosSur,
    areaVentanasEste,
    areaVentanasNorte,
    areaVentanasOeste,
    areaVentanasSur,
    ciudad,
    numPersonas,
    potenciaEquipos,
    potenciaLuces,
    temperaturaInterior,
    materialMuro,
    materialVentana,
    radiacionSolar,
    tempDisenoInvierno,
    tipoActividad,
    humedadRelativaExterior,
    humedadRelativaInterior,
    presionAtmosferica,
    alturaEdificio,
    areaPiso,
    shieldingClass,
    velocidadViento,
  } = config;

  const {
    factorSeguridad,
    factorSombreadoInvierno,
    factorUVentana,
    factorGananciaSolarMuros,
    factorGananciaSolarVentanas,
  } = DEFAULT_VALUES;

  let tempExterior = tempDisenoInvierno;

  if (tempExterior == null && ciudad) {
    const datosClimaLocal = climaDB[ciudad.toLowerCase()];
    if (datosClimaLocal) {
      tempExterior = datosClimaLocal.tempDisenoInvierno;
    }
  }

  //Validaccion del clima
  if (tempExterior == null) {
    throw new Error(
      `No se encuentran los datos climaticos para la ciudad ${ciudad}`,
    );
  }

  const materialMuroData = materialesDB[materialMuro];

  if (!materialMuroData) {
    throw new Error(`Material "${materialMuro}" no encontrado`);
  }

  const materialVentanaData = materialesDB[materialVentana];
  if (!materialVentanaData) {
    throw new Error(
      `Material para ventanas "${materialVentana}" no encontrado`,
    );
  }

  const UValorMuros = calcularUValor(materialMuroData.resistenciaTermica);

  let UValorVentanas: number;

  if (materialVentanaData.resistenciaTermica) {
    // Usar la resistencia térmica del material
    UValorVentanas = 1 / (Rsi + materialVentanaData.resistenciaTermica + Rse);
  } else if (
    materialVentanaData.conductividad &&
    materialVentanaData.espesor_mm
  ) {
    // Calcular R a partir de conductividad y espesor
    const resistencia =
      materialVentanaData.espesor_mm / 1000 / materialVentanaData.conductividad;
    UValorVentanas = 1 / (Rsi + resistencia + Rse);
  } else {
    // Fallback: usar factorUVentana de DEFAULT_VALUES
    UValorVentanas = factorUVentana;
  }

  //  Áreas totales para transmisión
  const areaMurosTotal =
    areaMurosNorte + areaMurosSur + areaMurosEste + areaMurosOeste;
  const areaVentanasTotal =
    areaVentanasNorte + areaVentanasSur + areaVentanasEste + areaVentanasOeste;

  //  Carga por transmisión (NO depende de orientación)
  const deltaT = temperaturaInterior - tempExterior;
  const cargaTransmisionMuros = areaMurosTotal * UValorMuros * deltaT;
  const cargaTransmisionVentanas = areaVentanasTotal * UValorVentanas * deltaT;

  //  Ganancia solar por muros (depende de orientación)

  const gananciaMurosNorte =
    areaMurosNorte *
    gananciaSolarPorOrientacionMuros.N *
    factorSombreadoInvierno *
    factorGananciaSolarMuros;
  const gananciaMurosSur =
    areaMurosSur *
    gananciaSolarPorOrientacionMuros.S *
    factorSombreadoInvierno *
    factorGananciaSolarMuros;
  const gananciaMurosEste =
    areaMurosEste *
    gananciaSolarPorOrientacionMuros.E *
    factorSombreadoInvierno *
    factorGananciaSolarMuros;
  const gananciaMurosOeste =
    areaMurosOeste *
    gananciaSolarPorOrientacionMuros.O *
    factorSombreadoInvierno *
    factorGananciaSolarMuros;

  const gananciaSolarMurosTotal =
    gananciaMurosEste +
    gananciaMurosNorte +
    gananciaMurosOeste +
    gananciaMurosSur;

  //  Ganancia solar por ventanas (depende de orientación)

  const gananciaVentanasNorte =
    areaVentanasNorte *
    gananciaSolarPorOrientacionVentanas.N *
    factorSombreadoInvierno *
    factorGananciaSolarVentanas;
  const gananciaVentanasSur =
    areaVentanasSur *
    gananciaSolarPorOrientacionVentanas.S *
    factorSombreadoInvierno *
    factorGananciaSolarVentanas;
  const gananciaVentanasEste =
    areaVentanasEste *
    gananciaSolarPorOrientacionVentanas.E *
    factorSombreadoInvierno *
    factorGananciaSolarVentanas;
  const gananciaVentanasOeste =
    areaVentanasOeste *
    gananciaSolarPorOrientacionVentanas.O *
    factorSombreadoInvierno *
    factorGananciaSolarVentanas;

  const gananciaSolarVentanasTotal =
    gananciaVentanasNorte +
    gananciaVentanasSur +
    gananciaVentanasEste +
    gananciaVentanasOeste;

  //  Total carga solar
  const cargaSolarTotal = gananciaSolarMurosTotal + gananciaSolarVentanasTotal;

  //Carga por personas
  const actPersona = actividadesDB[tipoActividad ?? "seatedVeryLight"];
  const cargaSensiblePersona = numPersonas * actPersona.sensible;
  const cargaLatentePersona = numPersonas * actPersona.latent;
  const cargaPersonas = cargaSensiblePersona + cargaLatentePersona;

  const cargaParcial =
    cargaTransmisionMuros +
    cargaTransmisionVentanas -
    cargaSolarTotal -
    cargaPersonas -
    potenciaLuces -
    potenciaEquipos;

  //Infiltracion
  const infiltracionParams = {
    velocidadViento: velocidadViento ?? 3.5,
    deltaT: Math.abs(deltaT),
    alturaEdificio: alturaEdificio ?? 3.0,
    areaPiso: areaPiso ?? 100,
    shieldingClass: (shieldingClass as ShieldingClass) ?? 3,
  };

  const { flujoAire } = calcularInfiltracion(infiltracionParams);

  // Carga sensible por infiltración (invierno) calculada por flujo másico
  const tempKelvinH = temperaturaInterior + 273.15;
  const densidadAireH = (presionAtmosferica ?? 101.325) / (0.287 * tempKelvinH);
  const flujoMasicoH = (flujoAire / 3600) * densidadAireH; // kg/s
  const CpH = 1005; // J/kgK
  const cargaInfiltracion = flujoMasicoH * CpH * Math.abs(deltaT);

  const cargaLatenteInfiltracion = calcCargaLatenteInfiltracion({
    tempExterior: tempExterior,
    humedadRelativaExterior: humedadRelativaExterior ?? 65,
    presionAtmosferica: presionAtmosferica ?? 101.325,
    tempInterior: temperaturaInterior,
    humedadRelativaInterior: humedadRelativaInterior ?? 50,
    flujoAireInfiltrado: flujoAire,
  });

  const cargaTotal =
    cargaParcial + cargaInfiltracion + cargaLatenteInfiltracion;

  const totalFs = Math.max(0, Math.ceil(cargaTotal * (1 + factorSeguridad)));
  const Btu = Math.ceil(totalFs * 3.412);
  const TR = Btu / 12000;

  return {
    watts: totalFs,
    btuH: Btu,
    TR: parseFloat(TR.toFixed(2)),
    desglose: {
      transmision: Math.ceil(cargaTransmisionMuros + cargaTransmisionVentanas),
      solar: -Math.ceil(cargaSolarTotal),
      cargaSensiblePersonas: -Math.ceil(cargaSensiblePersona),
      cargaLatentePersonas: -Math.ceil(cargaLatentePersona),
      cargaLatenteInfiltracion: Math.ceil(cargaLatenteInfiltracion),
      luces: -potenciaLuces,
      equipos: -potenciaEquipos,
      infiltracion: Math.ceil(cargaInfiltracion),
    },
    detalles: {
      uValor: parseFloat(UValorMuros.toFixed(3)),
      deltaT: parseFloat(deltaT.toFixed(1)),
      tempExterior: tempExterior,
      radiacionSolar: radiacionSolar,
      uMuro: parseFloat(UValorMuros.toFixed(3)),
      uVentana: parseFloat(UValorVentanas.toFixed(3)),
    },
  };
}

//unificar las funciones
export function calculateLoads(valores: BuildingConfig) {
  const cooling = calculateCoolingLoad(valores);
  const heating = calculateHeatingLoad(valores);

  return {
    cooling: { ...cooling },
    heating: { ...heating },
  };
}
