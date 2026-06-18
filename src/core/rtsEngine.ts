import { actividadesDB } from "./actividadesPersBD";
import { Rse, Rsi, DEFAULT_VALUES } from "./constants";
import { climaDB, gananciaSolarPorOrientacionMuros, gananciaSolarPorOrientacionVentanas, materialesDB } from './database'
import { calcularInfiltracion } from "./infiltrationModel";
import type { ShieldingClass } from "./infiltrationModel";

import type { BuildingConfig } from "./interfaces";
import { calcCargaLatenteInfiltracion } from "./latentLoad";

export function calcularUValor(resistenciaTermica: number): number {

  // U = 1 / (Rsi + R_material + Rse)
  // Calcula la transmitancia térmica (W/m²K) a partir de la resistencia del material
  const result = 1 / (Rsi + resistenciaTermica + Rse)

  return result
}

export function calculateCoolingLoad(config: BuildingConfig) {

  const { areaMurosEste, areaMurosNorte, areaMurosOeste, areaMurosSur, areaVentanasEste, areaVentanasNorte, areaVentanasOeste, areaVentanasSur, ciudad, numPersonas, potenciaEquipos, potenciaLuces, temperaturaInterior, tipoMaterial, radiacionSolar, tempDisenoVerano, tipoActividad, humedadRelativaExterior, humedadRelativaInterior, presionAtmosferica, alturaEdificio, areaPiso, shieldingClass, velocidadViento } = config

  //Validaccion del clima
  let tempExterior = tempDisenoVerano

  if ((!tempExterior || tempExterior === 0) && ciudad) {
    const datosClimaLocal = climaDB[ciudad.toLowerCase()];
    if (datosClimaLocal) {
      tempExterior = datosClimaLocal.tempDisenoVerano;
    }
  }

  if (!tempExterior || tempExterior === 0) {
    throw new Error(`No se encuentran los datos climaticos para la ciudad ${ciudad}`);
  }

  const material = materialesDB[tipoMaterial]

  if (!material) {
    throw new Error(`Material "${tipoMaterial}" no encontrado`);
  }

  const UValorMuros = calcularUValor(material.resistenciaTermica);

  const { factorDeInfiltracion, factorSeguridad, factorSombreado, factorUVentana, factorGananciaSolarMuros, factorGananciaSolarVentanas } = DEFAULT_VALUES


  //  Áreas totales para transmisión
  const areaMurosTotal = areaMurosNorte + areaMurosSur + areaMurosEste + areaMurosOeste;
  const areaVentanasTotal = areaVentanasNorte + areaVentanasSur + areaVentanasEste + areaVentanasOeste;

  //  Carga por transmisión (NO depende de orientación)
  const deltaT = tempExterior - temperaturaInterior;
  const cargaTransmisionMuros = areaMurosTotal * UValorMuros * deltaT;
  const cargaTransmisionVentanas = areaVentanasTotal * factorUVentana * deltaT;

  //  Ganancia solar por muros (depende de orientación)

  const gananciaMurosNorte = areaMurosNorte * gananciaSolarPorOrientacionMuros.N * factorSombreado * factorGananciaSolarMuros;
  const gananciaMurosSur = areaMurosSur * gananciaSolarPorOrientacionMuros.S * factorSombreado * factorGananciaSolarMuros;
  const gananciaMurosEste = areaMurosEste * gananciaSolarPorOrientacionMuros.E * factorSombreado * factorGananciaSolarMuros;
  const gananciaMurosOeste = areaMurosOeste * gananciaSolarPorOrientacionMuros.O * factorSombreado * factorGananciaSolarMuros;

  const gananciaSolarMurosTotal = gananciaMurosEste + gananciaMurosNorte + gananciaMurosOeste + gananciaMurosSur;

  //  Ganancia solar por ventanas (depende de orientación)

  const gananciaVentanasNorte = areaVentanasNorte * gananciaSolarPorOrientacionVentanas.N * factorSombreado * factorGananciaSolarVentanas;
  const gananciaVentanasSur = areaVentanasSur * gananciaSolarPorOrientacionVentanas.S * factorSombreado * factorGananciaSolarVentanas;
  const gananciaVentanasEste = areaVentanasEste * gananciaSolarPorOrientacionVentanas.E * factorSombreado * factorGananciaSolarVentanas;
  const gananciaVentanasOeste = areaVentanasOeste * gananciaSolarPorOrientacionVentanas.O * factorSombreado * factorGananciaSolarVentanas;

  const gananciaSolarVentanasTotal = gananciaVentanasNorte + gananciaVentanasSur + gananciaVentanasEste + gananciaVentanasOeste;

  //  Total carga solar
  const cargaSolarTotal = gananciaSolarMurosTotal + gananciaSolarVentanasTotal;

  //Carga por Personas
  const actiPersona = actividadesDB[tipoActividad || 'seatedVeryLight']
  const cargaSensiblePersona = numPersonas * actiPersona.sensible;
  const cargaLatentePersona = numPersonas * actiPersona.latent
  const cargaPersonas = cargaSensiblePersona + cargaLatentePersona;

  const cargaParcial = cargaTransmisionMuros + cargaTransmisionVentanas + cargaSolarTotal + cargaPersonas + potenciaLuces + potenciaEquipos;

  // Infiltracion
  const infiltracionParams = {
    velocidadViento: velocidadViento || 3.5,
    deltaT: Math.abs(deltaT),
    alturaEdificio: alturaEdificio || 3.0,
    areaPiso: areaPiso || 100,
    shieldingClass: (shieldingClass as ShieldingClass) || 3,
  };

  const { flujoAire } = calcularInfiltracion(infiltracionParams);

  const cargaInfiltracion = cargaParcial * factorDeInfiltracion;

  const cargaLatenteInfiltracion = calcCargaLatenteInfiltracion({
    tempExterior: tempExterior,
    humedadRelativaExterior: humedadRelativaExterior || 65,
    presionAtmosferica: presionAtmosferica || 101.325,
    tempInterior: temperaturaInterior,
    humedadRelativaInterior: humedadRelativaInterior || 50,
    flujoAireInfiltrado: flujoAire,
  });

  const cargaTotal = cargaParcial + cargaInfiltracion + cargaLatenteInfiltracion;

  const totalFs = Math.ceil(cargaTotal * (1 + factorSeguridad))

  const Btu = Math.ceil(totalFs * 3.412)

  const TR = Btu / 12000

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
      infiltracion: Math.ceil(cargaInfiltracion)
    },
    detalles: {
      uValor: parseFloat(UValorMuros.toFixed(3)),
      uVentana: factorUVentana,
      deltaT: parseFloat(deltaT.toFixed(1)),
      tempExterior: tempExterior,
      radiacionSolar: radiacionSolar
    }
  };
}

export function calculateHeatingLoad(config: BuildingConfig) {

  const { areaMurosEste, areaMurosNorte, areaMurosOeste, areaMurosSur, areaVentanasEste, areaVentanasNorte, areaVentanasOeste, areaVentanasSur, ciudad, numPersonas, potenciaEquipos, potenciaLuces, temperaturaInterior, tipoMaterial, radiacionSolar, tempDisenoInvierno, tipoActividad, humedadRelativaExterior, humedadRelativaInterior, presionAtmosferica, alturaEdificio, areaPiso, shieldingClass, velocidadViento } = config

  let tempExterior = tempDisenoInvierno

  if (!tempExterior && ciudad) {
    const datosClimaLocal = climaDB[ciudad.toLowerCase()];
    if (datosClimaLocal) {
      tempExterior = datosClimaLocal.tempDisenoInvierno;
    }
  }


  //Validaccion del clima
  if (!tempExterior || tempExterior === 0) {
    throw new Error(`No se encuentran los datos climaticos para la ciudad ${ciudad}`);
  }

  const material = materialesDB[tipoMaterial]

  if (!material) {
    throw new Error(`Material "${tipoMaterial}" no encontrado`);
  }

  const UValorMuros = calcularUValor(material.resistenciaTermica);

  const { factorDeInfiltracionInvierno, factorSeguridad, factorSombreadoInvierno, factorUVentana, factorGananciaSolarMuros, factorGananciaSolarVentanas } = DEFAULT_VALUES


  //  Áreas totales para transmisión
  const areaMurosTotal = areaMurosNorte + areaMurosSur + areaMurosEste + areaMurosOeste;
  const areaVentanasTotal = areaVentanasNorte + areaVentanasSur + areaVentanasEste + areaVentanasOeste;

  //  Carga por transmisión (NO depende de orientación)
  const deltaT = temperaturaInterior - tempExterior
  const cargaTransmisionMuros = areaMurosTotal * UValorMuros * deltaT;
  const cargaTransmisionVentanas = areaVentanasTotal * factorUVentana * deltaT;

  //  Ganancia solar por muros (depende de orientación)

  const gananciaMurosNorte = areaMurosNorte * gananciaSolarPorOrientacionMuros.N * factorSombreadoInvierno * factorGananciaSolarMuros;
  const gananciaMurosSur = areaMurosSur * gananciaSolarPorOrientacionMuros.S * factorSombreadoInvierno * factorGananciaSolarMuros;
  const gananciaMurosEste = areaMurosEste * gananciaSolarPorOrientacionMuros.E * factorSombreadoInvierno * factorGananciaSolarMuros;
  const gananciaMurosOeste = areaMurosOeste * gananciaSolarPorOrientacionMuros.O * factorSombreadoInvierno * factorGananciaSolarMuros;

  const gananciaSolarMurosTotal = gananciaMurosEste + gananciaMurosNorte + gananciaMurosOeste + gananciaMurosSur;

  //  Ganancia solar por ventanas (depende de orientación)

  const gananciaVentanasNorte = areaVentanasNorte * gananciaSolarPorOrientacionVentanas.N * factorSombreadoInvierno * factorGananciaSolarVentanas;
  const gananciaVentanasSur = areaVentanasSur * gananciaSolarPorOrientacionVentanas.S * factorSombreadoInvierno * factorGananciaSolarVentanas;
  const gananciaVentanasEste = areaVentanasEste * gananciaSolarPorOrientacionVentanas.E * factorSombreadoInvierno * factorGananciaSolarVentanas;
  const gananciaVentanasOeste = areaVentanasOeste * gananciaSolarPorOrientacionVentanas.O * factorSombreadoInvierno * factorGananciaSolarVentanas;

  const gananciaSolarVentanasTotal = gananciaVentanasNorte + gananciaVentanasSur + gananciaVentanasEste + gananciaVentanasOeste;

  //  Total carga solar
  const cargaSolarTotal = gananciaSolarMurosTotal + gananciaSolarVentanasTotal;

  //Carga por personas
  const actPersona = actividadesDB[tipoActividad || 'seatedVeryLight'];
  const cargaSensiblePersona = numPersonas * actPersona.sensible;
  const cargaLatentePersona = numPersonas * actPersona.latent;
  const cargaPersonas = cargaSensiblePersona + cargaLatentePersona;

  const cargaParcial = cargaTransmisionMuros + cargaTransmisionVentanas - cargaSolarTotal + cargaPersonas + potenciaLuces + potenciaEquipos;

  //Infiltracion
  const infiltracionParams = {
    velocidadViento: velocidadViento || 3.5,
    deltaT: Math.abs(deltaT),
    alturaEdificio: alturaEdificio || 3.0,
    areaPiso: areaPiso || 100,
    shieldingClass: (shieldingClass as ShieldingClass) || 3,
  };

  const cargaInfiltracion = cargaParcial * factorDeInfiltracionInvierno;

  const { flujoAire } = calcularInfiltracion(infiltracionParams)

  const cargaLatenteInfiltracion = calcCargaLatenteInfiltracion({
    tempExterior: tempExterior,
    humedadRelativaExterior: humedadRelativaExterior || 65,
    presionAtmosferica: presionAtmosferica || 101.325,
    tempInterior: temperaturaInterior,
    humedadRelativaInterior: humedadRelativaInterior || 50,
    flujoAireInfiltrado: flujoAire,
  });

  const cargaTotal = cargaParcial + cargaInfiltracion + cargaLatenteInfiltracion;

  const totalFs = Math.ceil(cargaTotal * (1 + factorSeguridad))

  const Btu = Math.ceil(totalFs * 3.412)
  const TR = Btu / 12000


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
      infiltracion: Math.ceil(cargaInfiltracion)
    },
    detalles: {
      uValor: parseFloat(UValorMuros.toFixed(3)),
      uVentana: factorUVentana,
      deltaT: parseFloat(deltaT.toFixed(1)),
      tempExterior: tempExterior,
      radiacionSolar: radiacionSolar
    }
  };
}


//unificar las funciones
export function calculateLoads(valores: BuildingConfig) {

  const cooling = calculateCoolingLoad(valores);
  const heating = calculateHeatingLoad(valores)

  return {
    cooling: { ...cooling },
    heating: { ...heating }
  }

}
