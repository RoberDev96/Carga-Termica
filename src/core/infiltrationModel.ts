
export type ShieldingClass = 1 | 2 | 3 | 4 | 5;

interface InfiltrationParams {
  // Datos climáticos
  velocidadViento: number;
  deltaT: number;
  alturaEdificio: number;
  areaPiso: number;
  shieldingClass: ShieldingClass;

  ela?: number;                   // m² (área efectiva de fugas)
}

const WIND_FACTORS: Record<ShieldingClass, number> = {
  1: 0.40,   // Sin obstrucciones: mayor exposición al viento
  2: 0.35,   // Ligeramente protegido
  3: 0.30,   // Protección normal
  4: 0.25,   // Bien protegido
  5: 0.20,   // Muy protegido: menor exposición al viento
};

function calcularFactorChimenea(altura: number): number {
  // ASHRAE Handbook, Chapter 16
  const fs = 0.0065 * Math.sqrt(altura);
  return fs;
}

function calcularTasaInfiltracion(
  velocidadViento: number,
  alturaEdificio: number,
  deltaT: number,
  shieldingClass: ShieldingClass
): number {
  const fs = calcularFactorChimenea(alturaEdificio);
  const fw = WIND_FACTORS[shieldingClass];

  // Ecuación LBL: s = sqrt( (fs² × ΔT) + (fw² × v²) )
  const term1 = fs * fs * Math.abs(deltaT);
  const term2 = fw * fw * velocidadViento * velocidadViento;

  const s = Math.sqrt(term1 + term2);
  return s;
}


function estimarELA(areaPiso: number) {
  // Aproximación base; el abrigo contra viento no determina la hermeticidad.
  return areaPiso * 0.0008;
}

function calcFlujoInfiltracion(ela: number, tasaInfiltracion: number): number {

  return ela * tasaInfiltracion * 3600
}

export function calcularInfiltracion(params: InfiltrationParams): {
  flujoAire: number;      // m³/h
  tasaInfiltracion: number; // m/s
  ela: number;            // m²
} {
  const {
    velocidadViento,
    deltaT,
    alturaEdificio,
    areaPiso,
    shieldingClass,
    ela: elaProvided
  } = params;

  // Calcular ELA (usar la proporcionada o estimar)
  const ela = elaProvided ?? estimarELA(areaPiso);

  // Calcular tasa de infiltración
  const tasaInfiltracion = calcularTasaInfiltracion(
    velocidadViento,
    alturaEdificio,
    deltaT,
    shieldingClass
  );

  // Calcular flujo de aire
  const flujoAire = calcFlujoInfiltracion(ela, tasaInfiltracion);

  return {
    flujoAire,
    tasaInfiltracion,
    ela
  };
}

export function getShieldingClassDescription(shieldingClass: ShieldingClass): string {
  const descriptions = {
    1: 'Sin obstrucciones (costa, campo abierto)',
    2: 'Ligeramente protegido (pocas obstrucciones)',
    3: 'Protección normal (entorno suburbano)',
    4: 'Bien protegido (entorno urbano)',
    5: 'Muy protegido (edificios y obstáculos cercanos)',
  };
  return descriptions[shieldingClass];
}
