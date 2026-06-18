import { materialesDB } from '../../../../core/database'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormSchema } from "../schemas/form";
import type { FormData } from "../schemas/form";
import { useLocationData } from '../hooks/useLocationData';
import { useEffect, useState } from 'react';
import { useClimateData } from '../hooks/useClimateData';
import { ACTIVIDAD_DEFAULT, actividadesDB } from '../../../../core/actividadesPersBD';


interface InputFormProps {
  onSubmit: (data: FormData) => void
}

export const InputForm = ({ onSubmit }: InputFormProps) => {

  const { countries, cities, selectedCountry, loadingCountries, loadingCities, handleCountryChange,
    selectCityByName, selectedCity
  } = useLocationData();

  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lon: number } | null>(null);

  const { data: climateData, isLoading: isLoadingClimate, isError: isClimateError } = useClimateData({
    lat: selectedCoords?.lat ?? 0,
    lon: selectedCoords?.lon ?? 0,
    enabled: !!selectedCoords,
  });

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>({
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
      tipoMaterial: "ladrilloHueco",
      alturaEdificio: 3,
      areaPiso: 100,
      shieldingClass: 3,
      velocidadViento: 0,
      nombreProyecto: ""
    }
  })

  const material = Object.keys(materialesDB)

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
    <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md" onSubmit={handleSubmit(onSubmit)}>

      <label className="block text-sm font-semibold text-slate-700">Nombre del Proyecto</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="text" {...register("nombreProyecto")} />

      {/* País */}
      <div>
        <label className="block text-sm font-medium">País</label>
        <input type="hidden" {...register("pais")} />
        <select
          value={selectedCountry}
          onChange={onCountryChange}
          disabled={loadingCountries}
          className="w-full border rounded p-2"
        >
          <option value="">Selecciona un país</option>
          {countries.map((country) => (
            <option key={country.iso2} value={country.iso2}>
              {country.name}
            </option>
          ))}
        </select>
        {errors.pais && <span className="text-red-600 text-sm">{errors.pais.message}</span>}
      </div>

      {/* Ciudad (solo si hay país seleccionado) */}
      {selectedCountry && (
        <div>
          <label className="block text-sm font-medium">Ciudad</label>
          <input type="hidden" {...register("ciudad")} />
          <select
            onChange={onCityChange}
            disabled={loadingCities}
            className="w-full border rounded p-2"
            value={selectedCity?.name || ""}
          >
            <option value="">Selecciona una ciudad</option>
            {cities.map((city) => (
              <option key={city.id} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
          {errors.ciudad && <span className="text-red-600 text-sm">{errors.ciudad.message}</span>}
        </div>
      )}

      {/* Indicador de carga climática */}
      {selectedCoords && isLoadingClimate && (
        <div className="text-sm text-sky-600 mt-1 flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-sky-600 border-t-transparent rounded-full animate-spin"></div>
          Obteniendo datos climáticos de NASA...
        </div>
      )}

      {/* Error al obtener datos climáticos */}
      {isClimateError && (
        <div className="text-sm text-red-600 mt-1">
          ⚠️ No se pudieron obtener datos climáticos. Se usarán valores estándar.
        </div>
      )}

      {/* Ahora - Muros por orientación */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Muros - Norte (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaMurosNorte", { valueAsNumber: true })} />
          {errors.areaMurosNorte && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaMurosNorte.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Muros - Sur (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaMurosSur", { valueAsNumber: true })} />
          {errors.areaMurosSur && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaMurosSur.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Muros - Este (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaMurosEste", { valueAsNumber: true })} />
          {errors.areaMurosEste && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaMurosEste.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Muros - Oeste (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaMurosOeste", { valueAsNumber: true })} />
          {errors.areaMurosOeste && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaMurosOeste.message}</span>}
        </div>
      </div>

      {/* Ventanas por orientación */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Ventanas - Norte (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaVentanasNorte", { valueAsNumber: true })} />
          {errors.areaVentanasNorte && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaVentanasNorte.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Ventanas - Sur (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaVentanasSur", { valueAsNumber: true })} />
          {errors.areaVentanasSur && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaVentanasSur.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Ventanas - Este (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaVentanasEste", { valueAsNumber: true })} />
          {errors.areaVentanasEste && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaVentanasEste.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Ventanas - Oeste (m²)</label>
          <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("areaVentanasOeste", { valueAsNumber: true })} />
          {errors.areaVentanasOeste && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.areaVentanasOeste.message}</span>}
        </div>
      </div>

      {/* Infiltracion */}
      {/*  Después de los campos de áreas, agregar: */}
      <h3 className="font-semibold text-slate-700 mt-4">Datos del Edificio para Infiltración</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Altura del Edificio (m)</label>
          <input
            type="number"
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            {...register("alturaEdificio", { valueAsNumber: true })}
            placeholder="Ej: 10"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">Área del Piso (m²)</label>
          <input
            type="number"
            className="w-full rounded-lg border border-slate-200 px-3 py-2"
            {...register("areaPiso", { valueAsNumber: true })}
            placeholder="Ej: 500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700">Clase de Protección</label>
        <select className="w-full rounded-lg border border-slate-200 px-3 py-2" {...register("shieldingClass", { valueAsNumber: true })}>
          <option value="1">Muy protegido (urbano denso)</option>
          <option value="2">Protegido (urbano)</option>
          <option value="3">Semiprotegido (suburbano)</option>
          <option value="4">Poco protegido (rural)</option>
          <option value="5">Sin protección (costa, campo)</option>
        </select>
        <small className="text-xs text-slate-500">
          ⚠️ Clasificación según ASHRAE. Zonas costeras (ej: Varadero, La Habana) → selecciona 5
        </small>
      </div>



      {/* Carga por personas */}
      <label className="block text-sm font-semibold text-slate-700">Numero de Personas</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("numPersonas", { valueAsNumber: true })} />
      {errors.numPersonas && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.numPersonas.message}</span>}

      <div>
        <label className="block text-sm font-semibold text-slate-700">Tipo de Actividad</label>
        <select className="w-full rounded-lg border border-slate-200 px-3 py-2" {...register("tipoActividad")}>
          {Object.entries(actividadesDB).map(([key, value]) => (
            <option key={key} value={key}>
              {value.nombre}
            </option>
          ))}
        </select>
      </div>

      {/* Iluminacion */}
      <label className="block text-sm font-semibold text-slate-700">Potencia de iluminacion (Watts)</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("potenciaLuces", { valueAsNumber: true })} />
      {errors.potenciaLuces && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.potenciaLuces.message}</span>}

      <label className="block text-sm font-semibold text-slate-700">Potencia de equipos (watts)</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("potenciaEquipos", { valueAsNumber: true })} />
      {errors.potenciaEquipos && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.potenciaEquipos.message}</span>}

      <label className="block text-sm font-semibold text-slate-700">Temperatura interior</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="number" {...register("temperaturaInterior", { valueAsNumber: true })} />
      {errors.temperaturaInterior && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.temperaturaInterior.message}</span>}

      {/* Humedad Interior */}
      <div>
        <label className="block text-sm font-semibold text-slate-700">
          Humedad Relativa Interior (%)
        </label>
        <input
          type="number"
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
          {...register("humedadRelativaInterior", { valueAsNumber: true })}
          placeholder="50% (recomendado)"
        />
        <small className="text-xs text-slate-500">ASHRAE recomienda 50-60% para confort</small>
      </div>

      <label className="block text-sm font-semibold text-slate-700" htmlFor='buscar'>Tipo de Material</label>
      <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" type="text" list="option" id="buscar" placeholder="Escribe o selecciona un material" {...register("tipoMaterial")} />
      <datalist className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500 focus:outline-none" id="option" >
        {material.map((v) => (
          <option value={v} key={v} >
            {materialesDB[v].nombre}
          </option>
        ))}
      </datalist>
      {errors.tipoMaterial && <span className='mt-1 flex items-center gap-1 text-sm text-red-600'>⚠️ {errors.tipoMaterial.message}</span>}

      <button className="mt-6 w-full rounded-lg bg-linear-to-r from-sky-600 to-sky-700 py-3 font-bold text-white shadow-md transition-all hover:from-sky-700 hover:to-sky-800 hover:shadow-lg" type='submit'>✅ Calcular</button>
    </form>
  )
}
