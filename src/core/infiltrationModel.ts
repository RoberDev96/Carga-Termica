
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
  1: 0.20,   // Muy protegido (urbano denso)
  2: 0.25,   // Protegido (urbano)
  3: 0.30,   // Semiprotegido (suburbano)
  4: 0.35,   // Poco protegido (rural)
  5: 0.40,   // Sin protección (costa, campo abierto)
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


function estimarELA(areaPiso: number, ShieldingClass: ShieldingClass) {

  const factorBase = {
    1: 0.0004,  // Urbano denso → más hermético
    2: 0.0006,
    3: 0.0008,
    4: 0.0010,
    5: 0.0012,  // Costa/campo → menos hermético
  };

  return areaPiso * factorBase[ShieldingClass]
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
  const ela = elaProvided ?? estimarELA(areaPiso, shieldingClass);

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
    1: 'Muy protegido (edificios altos alrededor, centro urbano)',
    2: 'Protegido (edificios de altura media, zona urbana)',
    3: 'Semiprotegido (viviendas, zona suburbana)',
    4: 'Poco protegido (edificios bajos, zona rural)',
    5: 'Sin protección (costa, campo abierto)',
  };
  return descriptions[shieldingClass];
}
