import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormSchema } from "../schemas/form";
import type { FormData } from "../schemas/form";
import { useLocationData } from '../hooks/useLocationData';
import { useEffect, useState } from 'react';
import { useClimateData } from '../hooks/useClimateData';
import { ACTIVIDAD_DEFAULT, actividadesDB } from '../../../../core/actividadesPersBD';
import { SurfaceInputModal } from './SurfaceInputModal';
import { SurfaceSummary } from './SurfaceSummary';

interface InputFormProps {
  onSubmit: (data: FormData) => void
}

export const InputForm = ({ onSubmit }: InputFormProps) => {

  const [isWallModalOpen, setIsWallModalOpen] = useState(false);
  const [isWindowModalOpen, setIsWindowModalOpen] = useState(false);

  const { countries, cities, selectedCountry, loadingCountries, loadingCities, handleCountryChange,
    selectCityByName, selectedCity
  } = useLocationData();

  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lon: number } | null>(null);

  const { data: climateData, isLoading: isLoadingClimate, isError: isClimateError } = useClimateData({
    lat: selectedCoords?.lat ?? 0,
    lon: selectedCoords?.lon ?? 0,
    enabled: !!selectedCoords,
  });

  const { register, handleSubmit, setValue, control, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      areaMurosNorte: 40,
      areaMurosSur: 40,
      areaMurosEste: 35,
      areaMurosOeste: 35,
      areaVentanasNorte: 8,
      areaVentanasSur: 10,
      areaVentanasEste: 6,
      areaVentanasOeste: 6,
      numPersonas: 10,
      tipoActividad: ACTIVIDAD_DEFAULT,
      potenciaLuces: 800,
      potenciaEquipos: 2000,
      temperaturaInterior: 24,
      humedadRelativaExterior: 50,
      humedadRelativaInterior: 50,
      presionAtmosferica: 101.325,
      ciudad: "",
      pais: "",
      latitud: 0,
      longitud: 0,
      materialMuro: "ladrilloHueco",
      materialVentana: "vidrio_soda_cal",
      alturaEdificio: 3,
      areaPiso: 100,
      shieldingClass: 3,
      velocidadViento: 0,
      nombreProyecto: ""
    }
  })

  const [
    areaMurosNorte = 0,
    areaMurosSur = 0,
    areaMurosEste = 0,
    areaMurosOeste = 0,
    areaVentanasNorte = 0,
    areaVentanasSur = 0,
    areaVentanasEste = 0,
    areaVentanasOeste = 0,
  ] = useWatch({
    control,
    name: [
      "areaMurosNorte",
      "areaMurosSur",
      "areaMurosEste",
      "areaMurosOeste",
      "areaVentanasNorte",
      "areaVentanasSur",
      "areaVentanasEste",
      "areaVentanasOeste",
    ],
  });

  const [selectedWallMaterial = "", selectedWindowMaterial = ""] = useWatch({
    control,
    name: ["materialMuro", "materialVentana"],
  });

  const wallValues = {
    norte: areaMurosNorte,
    sur: areaMurosSur,
    este: areaMurosEste,
    oeste: areaMurosOeste,
  };

  // Valores de ventanas
  const windowValues = {
    norte: areaVentanasNorte,
    sur: areaVentanasSur,
    este: areaVentanasEste,
    oeste: areaVentanasOeste,
  };

  const handleWallSave = (values: { norte: number; sur: number; este: number; oeste: number }, materialId: string) => {
    setValue('areaMurosNorte', values.norte, { shouldDirty: true, shouldValidate: true });
    setValue('areaMurosSur', values.sur, { shouldDirty: true, shouldValidate: true });
    setValue('areaMurosEste', values.este, { shouldDirty: true, shouldValidate: true });
    setValue('areaMurosOeste', values.oeste, { shouldDirty: true, shouldValidate: true });
    setValue('materialMuro', materialId);
  };

  const handleWindowSave = (values: { norte: number; sur: number; este: number; oeste: number }, materialId: string) => {
    setValue('areaVentanasNorte', values.norte, { shouldDirty: true, shouldValidate: true });
    setValue('areaVentanasSur', values.sur, { shouldDirty: true, shouldValidate: true });
    setValue('areaVentanasEste', values.este, { shouldDirty: true, shouldValidate: true });
    setValue('areaVentanasOeste', values.oeste, { shouldDirty: true, shouldValidate: true });
    setValue('materialVentana', materialId);
  };

  const onCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const countryCode = e.target.value;
    handleCountryChange(countryCode);
    setValue("pais", countryCode, { shouldValidate: true, shouldDirty: true });
    setValue("ciudad", "", { shouldValidate: true, shouldDirty: true });
    setValue("latitud", 0, { shouldDirty: true });
    setValue("longitud", 0, { shouldDirty: true });
  };

  const onCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cityName = e.target.value;
    if (!cityName) return;

    const city = selectCityByName(cityName);
    if (city) {
      setValue("ciudad", city.name, { shouldValidate: true, shouldDirty: true });

      const lat = city.latitude;
      const lon = city.longitude;

      setSelectedCoords({ lat, lon })
      setValue("latitud", lat, { shouldDirty: true });
      setValue("longitud", lon, { shouldDirty: true });
    }
  };

  useEffect(() => {
    if (climateData) {
      setValue("tempDisenoVerano", climateData.tempMaxVerano);
      setValue("tempDisenoInvierno", climateData.tempMinInvierno);
      setValue("radiacionSolar", climateData.radiacionSolar);
      setValue("humedadRelativaExterior", climateData.humedadRelativa);
      setValue("presionAtmosferica", climateData.presionAtmosferica);
      setValue("velocidadViento", climateData.velocidadViento);

    }
  }, [climateData, setValue]);

  return (
    <form className="space-y-4 rounded-xl border border-border-subtle bg-surface-0 p-6 shadow-sm transition-[box-shadow] duration-(--duration-default) hover:shadow-md motion-reduce:transition-none" onSubmit={handleSubmit(onSubmit)}>

      <label htmlFor="project-name" className="block text-sm font-semibold text-text-primary">Nombre del Proyecto</label>
      <input id="project-name" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent px-3 py-2 text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" type="text" {...register("nombreProyecto")} />

      {/* País */}
      <div>
        <label htmlFor="country" className="block text-sm font-medium text-text-primary">País</label>
        <input type="hidden" {...register("pais")} />
        <select
          id="country"
          value={selectedCountry}
          onChange={onCountryChange}
          disabled={loadingCountries}
          className="w-full rounded-md border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent p-2 text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
        >
          <option value="">Selecciona un país</option>
          {countries.map((country) => (
            <option key={country.iso2} value={country.iso2}>
              {country.name}
            </option>
          ))}
        </select>
        {errors.pais && <span className="text-danger text-sm">{errors.pais.message}</span>}
      </div>

      {/* Ciudad (solo si hay país seleccionado) */}
      {selectedCountry && (
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-text-primary">Ciudad</label>
          <input type="hidden" {...register("ciudad")} />
          <select
            id="city"
            onChange={onCityChange}
            disabled={loadingCities}
            className="w-full rounded-md border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent p-2 text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
            value={selectedCity?.name || ""}
          >
            <option value="">Selecciona una ciudad</option>
            {cities.map((city) => (
              <option key={city.id} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
          {errors.ciudad && <span className="text-danger text-sm">{errors.ciudad.message}</span>}
        </div>
      )}

      {/* Indicador de carga climática */}
      {selectedCoords && isLoadingClimate && (
        <div role="status" className="mt-1 flex items-center gap-2 text-sm text-info">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-info border-t-transparent motion-reduce:animate-none"></div>
          Obteniendo datos climáticos de NASA...
        </div>
      )}

      {/* Error al obtener datos climáticos */}
      {isClimateError && (
        <div role="alert" className="mt-1 text-sm text-danger">
          No se pudieron cargar los datos climáticos. Revisa tu conexión o ajusta las temperaturas manualmente.
        </div>
      )}

      {/* Áreas de Muros */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-text-primary">🧱 Áreas de Muros</label>
        <SurfaceSummary
          label="Muros"
          values={wallValues}
          unit="m²"
          icon="🧱"
          onClick={() => setIsWallModalOpen(true)}
        />
        {errors.areaMurosNorte && (
          <span className="text-sm text-danger">⚠️ {errors.areaMurosNorte.message}</span>
        )}
      </div>

      {/* Áreas de Ventanas */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-text-primary">🪟 Áreas de Ventanas</label>
        <SurfaceSummary
          label="Ventanas"
          values={windowValues}
          unit="m²"
          icon="🪟"
          onClick={() => setIsWindowModalOpen(true)}
        />
        {errors.areaVentanasNorte && (
          <span className="text-sm text-danger">⚠️ {errors.areaVentanasNorte.message}</span>
        )}
      </div>

      {/* Modales */}
      {
        isWallModalOpen && (
          <SurfaceInputModal
            isOpen={isWallModalOpen}
            onClose={() => setIsWallModalOpen(false)}
            onSave={handleWallSave}
            title="Áreas de Muros"
            description="Ingresa el área de muros para cada orientación y selecciona el material"
            initialValues={wallValues}
            initialMaterial={selectedWallMaterial || 'ladrilloHueco'}
            unit="m²"
            icon="🧱"
            color="text-accent"
            materialLabel="Material de Muros"
            materialCategory="Mampostería|Hormigones|Aislamientos|Maderas" />
        )
      }

      {
        isWindowModalOpen && (
          <SurfaceInputModal
            isOpen={isWindowModalOpen}
            onClose={() => setIsWindowModalOpen(false)}
            onSave={handleWindowSave}
            title="Áreas de Ventanas"
            description="Ingresa el área de ventanas para cada orientación y selecciona el tipo de vidrio"
            initialValues={windowValues}
            initialMaterial={selectedWindowMaterial || 'vidrio_soda_cal'}
            unit="m²"
            icon="🪟"
            color="text-accent"
            materialLabel="Tipo de Vidrio"
            materialCategory="Vidrios" // Filtrar solo vidrios
          />
        )
      }
      {/* Infiltracion */}
      {/*  Después de los campos de áreas, agregar: */}
      <h3 className="mt-4 font-semibold text-text-primary">Datos del Edificio para Infiltración</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label htmlFor="building-height" className="block text-sm font-semibold text-text-primary">Altura del Edificio (m)</label>
          <input
              id="building-height"
            type="number"
              className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
            {...register("alturaEdificio", { valueAsNumber: true })}
            placeholder="Ej: 10"
          />
        </div>
        <div>
            <label htmlFor="floor-area" className="block text-sm font-semibold text-text-primary">Área del Piso (m²)</label>
          <input
              id="floor-area"
            type="number"
              className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
            {...register("areaPiso", { valueAsNumber: true })}
            placeholder="Ej: 500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="shielding-class" className="block text-sm font-semibold text-text-primary">Clase de Protección</label>
        <select id="shielding-class" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" {...register("shieldingClass", { valueAsNumber: true })}>
          <option value="1">Muy protegido (urbano denso)</option>
          <option value="2">Protegido (urbano)</option>
          <option value="3">Semiprotegido (suburbano)</option>
          <option value="4">Poco protegido (rural)</option>
          <option value="5">Sin protección (costa, campo)</option>
        </select>
        <small className="text-xs text-text-muted">
          ⚠️ Clasificación según ASHRAE. Zonas costeras (ej: Varadero, La Habana) → selecciona 5
        </small>
      </div>



      {/* Carga por personas */}
      <label htmlFor="people-count" className="block text-sm font-semibold text-text-primary">Numero de Personas</label>
      <input id="people-count" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" type="number" {...register("numPersonas", { valueAsNumber: true })} />
      {errors.numPersonas && <span className='mt-1 flex items-center gap-1 text-sm text-danger'>⚠️ {errors.numPersonas.message}</span>}

      <div>
        <label htmlFor="activity-type" className="block text-sm font-semibold text-text-primary">Tipo de Actividad</label>
        <select id="activity-type" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" {...register("tipoActividad")}>
          {Object.entries(actividadesDB).map(([key, value]) => (
            <option key={key} value={key}>
              {value.nombre}
            </option>
          ))}
        </select>
      </div>

      {/* Iluminacion */}
      <label htmlFor="lighting-power" className="block text-sm font-semibold text-text-primary">Potencia de iluminación (W)</label>
      <input id="lighting-power" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" type="number" {...register("potenciaLuces", { valueAsNumber: true })} />
      {errors.potenciaLuces && <span className='mt-1 flex items-center gap-1 text-sm text-danger'>⚠️ {errors.potenciaLuces.message}</span>}

      <label htmlFor="equipment-power" className="block text-sm font-semibold text-text-primary">Potencia de equipos (W)</label>
      <input id="equipment-power" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" type="number" {...register("potenciaEquipos", { valueAsNumber: true })} />
      {errors.potenciaEquipos && <span className='mt-1 flex items-center gap-1 text-sm text-danger'>⚠️ {errors.potenciaEquipos.message}</span>}

      <label htmlFor="indoor-temperature" className="block text-sm font-semibold text-text-primary">Temperatura interior (°C)</label>
      <input id="indoor-temperature" className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none" type="number" {...register("temperaturaInterior", { valueAsNumber: true })} />
      {errors.temperaturaInterior && <span className='mt-1 flex items-center gap-1 text-sm text-danger'>⚠️ {errors.temperaturaInterior.message}</span>}

      {/* Humedad Interior */}
      <div>
        <label htmlFor="indoor-humidity" className="block text-sm font-semibold text-text-primary">
          Humedad Relativa Interior (%)
        </label>
        <input
            id="indoor-humidity"
          type="number"
            className="w-full rounded-lg border border-border-subtle bg-surface-0 hover:border-accent hover:border-accent px-3 py-2 font-mono tabular-nums text-text-primary transition-colors duration-(--duration-default) focus-visible:outline-none focus-visible:border-focus focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-50 motion-reduce:transition-none"
          {...register("humedadRelativaInterior", { valueAsNumber: true })}
          placeholder="50% (recomendado)"
        />
        <small className="text-xs text-text-muted">ASHRAE recomienda 50-60% para confort</small>
      </div>


      <button disabled={isSubmitting || isLoadingClimate} className="mt-6 flex min-h-11 w-full items-center justify-center rounded-lg bg-accent py-3 font-bold text-accent-foreground shadow-sm transition-[color,background-color,box-shadow,transform] duration-(--duration-default) hover:bg-accent/90 hover:shadow-md active:scale-[0.98] active:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:bg-interactive disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none" type='submit'>{isSubmitting ? 'Calculando…' : isLoadingClimate ? 'Cargando clima…' : 'Calcular'}</button>
    </form >
  )
}
