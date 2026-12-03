interface LatentLoadParams {
  // Datos del aire exterior
  tempExterior: number;
  humedadRelativaExterior: number;
  presionAtmosferica: number;

  // Datos del aire interior (diseño)
  tempInterior: number;
  humedadRelativaInterior: number;

  // Volumen de aire infiltrado (m³/h)
  flujoAireInfiltrado: number;
}

function calcHumedadAboluta(temp: number, hr: number, presion: number) {
  const presionVaporSaturacion =
    0.61078 * Math.exp((17.27 * temp) / (temp + 237.3));
  const presionVapor = (hr / 100) * presionVaporSaturacion;

  return (0.62198 * presionVapor) / (presion - presionVapor);
}

/**
 * Carga latente por infiltración (Watts)
 * Q_latent = m_dot * h_fg * (W_exterior - W_interior)
 *
 * Donde:
 * - m_dot = flujo másico de aire (kg/s)
 * - h_fg = calor latente de vaporización (≈ 2501 kJ/kg a 0°C)
 * - W = humedad absoluta (kg_vapor/kg_aire_seco)
 */

export function calcCargaLatenteInfiltracion(params: LatentLoadParams): number {
  const {
    tempExterior,
    humedadRelativaExterior,
    presionAtmosferica,
    tempInterior,
    humedadRelativaInterior,
    flujoAireInfiltrado,
  } = params;

  const wExterior = calcHumedadAboluta(
    tempExterior,
    humedadRelativaExterior,
    presionAtmosferica,
  );
  const wInterior = calcHumedadAboluta(
    tempInterior,
    humedadRelativaInterior,
    presionAtmosferica,
  );

  if (wExterior <= wInterior) return 0;

  // Densidad del aire (kg/m3)
  const tempKelvin = tempInterior + 273.15;
  const densidadAire = presionAtmosferica / (0.287 * tempKelvin);

  // Flujo masico de aire (kg/s)
  const flujoMasico = (flujoAireInfiltrado / 3600) * densidadAire;

  //calor latente (kJ/kg)
  const hfg = 2501 - 2.42 * tempInterior;

  //Carga latente (kw)
  const potenciaLatente = flujoMasico * hfg * (wExterior - wInterior);

  const potenciaLatenteW = potenciaLatente * 1000;

  return potenciaLatenteW;
}
