import type { PowerApiResponse } from "./interface";

export interface ClimateData {
  tempMaxVerano: number;
  tempMinInvierno: number;
  radiacionSolar: number;
  humedadRelativa: number;
  presionAtmosferica: number;
  velocidadViento: number;
}

// Calcula el promedio
function promedioPorMeses(
  data: Record<string, number>,
  mesesPermitidos: number[],
): number {
  const valores: number[] = [];

  for (const [fecha, valor] of Object.entries(data)) {
    const mes = parseInt(fecha.substring(4, 6));

    if (mesesPermitidos.includes(mes)) {
      valores.push(valor);
    }
  }

  if (valores.length === 0) return 0;

  const suma = valores.reduce((acc, val) => acc + val, 0);
  return suma / valores.length;
}

export async function fetchClimateData(
  lat: number,
  lon: number,
): Promise<ClimateData> {
  const baseURL = (
    import.meta.env.VITE_API_BASE_URL ||
    "https://power.larc.nasa.gov/api/temporal/daily/point"
  ).replace(/\/+$/, "");

  const params = new URLSearchParams({
    parameters: "T2M_MAX,T2M_MIN,ALLSKY_SFC_SW_DWN,RH2M,PS,WS10M",
    community: "SB", // SB = Sustainable Buildings (para HVAC)
    longitude: lon.toString(),
    latitude: lat.toString(),
    start: "20200101",
    end: "20241231",
    format: "JSON",
  });

  const url = `${baseURL}?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`NASA POWER respondió HTTP ${response.status}`);
  }

  const data: PowerApiResponse = await response.json();

  const mesesVerano = [6, 7, 8];
  const mesesInvierno = [12, 1, 2];

  const tempMaxData = data.properties.parameter.T2M_MAX;
  const tempMinData = data.properties.parameter.T2M_MIN;
  const solarData = data.properties.parameter.ALLSKY_SFC_SW_DWN;

  const tempMaxVerano = promedioPorMeses(tempMaxData, mesesVerano);
  const tempMinInvierno = promedioPorMeses(tempMinData, mesesInvierno);
  const radiacionSolar = promedioPorMeses(
    solarData,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  const radiacionEnWm2 = radiacionSolar * 41.67;

  // Extraer humedad relativa y presión
  const humedadData = data.properties.parameter.RH2M;
  const presionData = data.properties.parameter.PS;

  // Calcular promedios anuales
  const humedadRelativa = promedioPorMeses(
    humedadData,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  const presionAtmosferica = promedioPorMeses(
    presionData,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );

  //velocidad del viento
  const vientoData = data.properties.parameter.WS10M;
  const velocidadViento = promedioPorMeses(
    vientoData,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );

  return {
    tempMaxVerano: Math.round(tempMaxVerano * 10) / 10,
    tempMinInvierno: Math.round(tempMinInvierno * 10) / 10,
    radiacionSolar: Math.round(radiacionEnWm2),
    humedadRelativa: Math.round(humedadRelativa),
    presionAtmosferica: Math.round(presionAtmosferica * 10) / 10,
    velocidadViento: Math.round(velocidadViento * 10) / 10,
  };
}
