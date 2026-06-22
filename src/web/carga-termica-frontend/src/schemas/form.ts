import { z } from 'zod';
import { actividadesDB } from '../../../../core/actividadesPersBD';
import type { ActividadType } from '../../../../core/interfaces';

// Mensajes de validación reutilizables
const POSITIVE_NUMBER = "Debe ser mayor a 0";
const NONNEGATIVE_NUMBER = "No puede ser negativo";
const INTEGER_NUMBER = "Debe ser un número entero";

const actividadesValidas = Object.keys(actividadesDB) as [ActividadType, ...ActividadType[]];

export const FormSchema = z.object({
  // Áreas de muros por orientación (m²)
  areaMurosNorte: z
    .number()
    .positive(POSITIVE_NUMBER),
  areaMurosSur: z
    .number()
    .positive(POSITIVE_NUMBER),
  areaMurosEste: z
    .number()
    .positive(POSITIVE_NUMBER),
  areaMurosOeste: z
    .number()
    .positive(POSITIVE_NUMBER),

  // Áreas de ventanas por orientación (m²)
  areaVentanasNorte: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),
  areaVentanasSur: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),
  areaVentanasEste: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),
  areaVentanasOeste: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),

  numPersonas: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER)
    .int(INTEGER_NUMBER),

  tipoActividad: z.enum(actividadesValidas, {
    error: "Selecciona un tipo de actividad",
  }),

  potenciaLuces: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),

  potenciaEquipos: z
    .number()
    .nonnegative(NONNEGATIVE_NUMBER),

  temperaturaInterior: z
    .number()
    .min(10, "La temperatura mínima es 10°C")
    .max(40, "La temperatura máxima es 40°C"),

  ciudad: z
    .string()
    .min(1, "Selecciona una ciudad"),

  pais: z
    .string()
    .min(1, "Selecciona un país"),

  latitud: z
    .number()
    .min(-90)
    .max(90),

  longitud: z
    .number()
    .min(-180)
    .max(180),

  materialMuro: z
    .string()
    .min(1, "Selecciona un material para muros"),

  materialVentana: z
    .string()
    .min(1, "Selecciona un material para ventanas"),

  nombreProyecto: z
    .string()
    .optional(),

  tempDisenoVerano: z
    .number()
    .optional(),

  tempDisenoInvierno: z
    .number()
    .optional(),

  radiacionSolar: z
    .number()
    .optional(),

  humedadRelativaExterior: z
    .number()
    .min(0)
    .max(100),

  presionAtmosferica: z
    .number()
    .positive(POSITIVE_NUMBER),

  humedadRelativaInterior: z
    .number()
    .min(30)
    .max(80),

  alturaEdificio: z
    .number(),

  areaPiso: z
    .number(),

  shieldingClass: z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
  ]),

  velocidadViento: z.number()
});

export type FormData = z.infer<typeof FormSchema>;
