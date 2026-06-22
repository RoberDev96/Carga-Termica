import type { ShieldingClass } from "./infiltrationModel";

export interface ClimaData {
  nombre: string
  tempDisenoVerano: number;
  tempDisenoInvierno: number;
  radiacionSolar: number;
}

export interface PropiedadesVidrio {
  uValor: number;
  shgc?: number;     
  vt?: number;       
  tipo: 'simple' | 'doble' | 'triple' | 'laminado';
  gas?: 'aire' | 'argon' | 'krypton' | 'xenon';
  lowE?: boolean;
  coating?: 'reflectante' | 'absorbente' | 'none';
  seguridad?: 'templado' | 'laminado' | 'none';
  altaGanancia?: boolean;
}

export interface MaterialData {
  nombre: string;
  resistenciaTermica: number;
  densidad?: number;
  calorEspecifico?: number;
  conductividad?: number;
  espesor_mm?: number;
  categoria?: string;
  propiedades?: PropiedadesVidrio;  // Nuevo: para vidrios
}


// Tipos de actividad según ASHRAE
export type ActividadType =
  | 'seatedTheater'
  | 'seatedTheaterNight'
  | 'seatedVeryLight'
  | 'moderatelyActive'
  | 'standingLightWork'
  | 'walkingStanding'
  | 'sedentaryWork'
  | 'lightBenchWork'
  | 'moderateDancing'
  | 'walking3mph'
  | 'bowling'
  | 'heavyWork'
  | 'heavyMachineWork'
  | 'athletics';

// Datos de calor por persona según actividad
export interface PersonaHeatData {
  total: number;
  sensible: number;
  latent: number;
  radiantPercent: number;
  nombre: string;
}

export interface BuildingConfig {
  // Identificación
  nombreProyecto?: string;

  // Áreas de muros por orientación (m²)
  areaMurosNorte: number;
  areaMurosSur: number;
  areaMurosEste: number;
  areaMurosOeste: number;

  // Áreas de ventanas por orientación (m²)
  areaVentanasNorte: number;
  areaVentanasSur: number;
  areaVentanasEste: number;
  areaVentanasOeste: number;

  // Cargas internas
  numPersonas: number;
  tipoActividad: ActividadType;
  potenciaLuces: number;
  potenciaEquipos: number;

  // Condiciones
  temperaturaInterior: number;

  //material
  materialMuro: string;
  materialVentana: string;

  // Ubicación
  ciudad: string;
  pais: string;
  latitud: number;
  longitud: number;

  tempDisenoVerano?: number;
  tempDisenoInvierno?: number;
  radiacionSolar?: number;

  humedadRelativaExterior: number;
  presionAtmosferica: number;
  humedadRelativaInterior: number;

  // para infiltracion
  alturaEdificio: number;          // m
  areaPiso: number;                // m²
  shieldingClass: ShieldingClass;  // 1-5
  velocidadViento: number; // m/s
}
