import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormSchema } from "../schemas/form";
import type { FormData } from "../schemas/form";
import { useLocationData } from "../hooks/useLocationData";
import { useEffect, useState } from "react";
import { useClimateData } from "../hooks/useClimateData";
import {
  ACTIVIDAD_DEFAULT,
  actividadesDB,
} from "../../../../core/actividadesPersBD";
import { SurfaceInputModal } from "./SurfaceInputModal";
import { SurfaceSummary } from "./SurfaceSummary";

interface InputFormProps {
  onSubmit: (data: FormData) => void;
}

export const InputForm = ({ onSubmit }: InputFormProps) => {
  const [isWallModalOpen, setIsWallModalOpen] = useState(false);
  const [isWindowModalOpen, setIsWindowModalOpen] = useState(false);

  const {
    countries,
    cities,
    selectedCountry,
    loadingCountries,
    loadingCities,
    handleCountryChange,
    selectCityByName,
    selectedCity,
  } = useLocationData();

  const [selectedCoords, setSelectedCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);

  const {
    data: climateData,
    isLoading: isLoadingClimate,
    isError: isClimateError,
  } = useClimateData({
    lat: selectedCoords?.lat ?? 0,
    lon: selectedCoords?.lon ?? 0,
    enabled: !!selectedCoords,
  });

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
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
      nombreProyecto: "",
    },
  });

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

  const handleWallSave = (
    values: { norte: number; sur: number; este: number; oeste: number },
    materialId: string,
  ) => {
    setValue("areaMurosNorte", values.norte, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaMurosSur", values.sur, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaMurosEste", values.este, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaMurosOeste", values.oeste, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("materialMuro", materialId);
  };

  const handleWindowSave = (
    values: { norte: number; sur: number; este: number; oeste: number },
    materialId: string,
  ) => {
    setValue("areaVentanasNorte", values.norte, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaVentanasSur", values.sur, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaVentanasEste", values.este, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("areaVentanasOeste", values.oeste, {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("materialVentana", materialId);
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
      setValue("ciudad", city.name, {
        shouldValidate: true,
        shouldDirty: true,
      });

      const lat = city.latitude;
      const lon = city.longitude;

      setSelectedCoords({ lat, lon });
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
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-0 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-text-primary">
          Ubicación y Clima
        </h2>
        <div>
          <label
            htmlFor="project-name"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Nombre del Proyecto
          </label>
          <input
            id="project-name"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-text-primary transition-colors focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            type="text"
            {...register("nombreProyecto")}
          />
        </div>
        <div>
          <label
            htmlFor="country"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            País
          </label>
          <input type="hidden" {...register("pais")} />
          <select
            id="country"
            value={selectedCountry}
            onChange={onCountryChange}
            disabled={loadingCountries}
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-text-primary transition-colors focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Selecciona un país</option>
            {countries.map((country) => (
              <option key={country.iso2} value={country.iso2}>
                {country.name}
              </option>
            ))}
          </select>
          {errors.pais && (
            <span className="text-sm text-danger">{errors.pais.message}</span>
          )}
        </div>
        {selectedCountry && (
          <div>
            <label
              htmlFor="city"
              className="mb-1 block text-sm font-medium text-text-muted"
            >
              Ciudad
            </label>
            <input type="hidden" {...register("ciudad")} />
            <select
              id="city"
              onChange={onCityChange}
              disabled={loadingCities}
              className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-text-primary transition-colors focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50"
              value={selectedCity?.name || ""}
            >
              <option value="">Selecciona una ciudad</option>
              {cities.map((city) => (
                <option key={city.id} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
            {errors.ciudad && (
              <span className="text-sm text-danger">
                {errors.ciudad.message}
              </span>
            )}
          </div>
        )}
        {selectedCoords && isLoadingClimate && (
          <div
            role="status"
            className="flex items-center gap-2 text-sm text-info"
          >
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-info border-t-transparent motion-reduce:animate-none"
            />
            Obteniendo datos climáticos de NASA...
          </div>
        )}
        {isClimateError && (
          <div role="alert" className="text-sm text-danger">
            No se pudieron cargar los datos climáticos. Revisa tu conexión o
            ajusta las temperaturas manualmente.
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="building-height"
              className="mb-1 block text-sm font-medium text-text-muted"
            >
              Altura del Edificio (m)
            </label>
            <input
              id="building-height"
              type="number"
              className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              {...register("alturaEdificio", { valueAsNumber: true })}
              placeholder="Ej: 10"
            />
          </div>
          <div>
            <label
              htmlFor="floor-area"
              className="mb-1 block text-sm font-medium text-text-muted"
            >
              Área del Piso (m²)
            </label>
            <input
              id="floor-area"
              type="number"
              className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              {...register("areaPiso", { valueAsNumber: true })}
              placeholder="Ej: 500"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-0 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-text-primary">
          Envolvente (Superficies)
        </h2>
        <div>
          <h3 className="mb-2 text-sm font-medium text-text-muted">
            Áreas de Muros
          </h3>
          <SurfaceSummary
            label="Muros"
            values={wallValues}
            unit="m²"
            icon="🧱"
            onClick={() => setIsWallModalOpen(true)}
          />
          {errors.areaMurosNorte && (
            <span className="text-sm text-danger">
              {errors.areaMurosNorte.message}
            </span>
          )}
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-text-muted">
            Áreas de Ventanas
          </h3>
          <SurfaceSummary
            label="Ventanas"
            values={windowValues}
            unit="m²"
            icon="🪟"
            onClick={() => setIsWindowModalOpen(true)}
          />
          {errors.areaVentanasNorte && (
            <span className="text-sm text-danger">
              {errors.areaVentanasNorte.message}
            </span>
          )}
        </div>
        {isWallModalOpen && (
          <SurfaceInputModal
            isOpen={isWallModalOpen}
            onClose={() => setIsWallModalOpen(false)}
            onSave={handleWallSave}
            title="Áreas de Muros"
            description="Ingresa el área de muros para cada orientación y selecciona el material"
            initialValues={wallValues}
            initialMaterial={selectedWallMaterial || "ladrilloHueco"}
            unit="m²"
            icon="🧱"
            color="text-accent"
            materialLabel="Material de Muros"
            materialCategory="Mampostería|Hormigones|Aislamientos|Maderas"
          />
        )}
        {isWindowModalOpen && (
          <SurfaceInputModal
            isOpen={isWindowModalOpen}
            onClose={() => setIsWindowModalOpen(false)}
            onSave={handleWindowSave}
            title="Áreas de Ventanas"
            description="Ingresa el área de ventanas para cada orientación y selecciona el tipo de vidrio"
            initialValues={windowValues}
            initialMaterial={selectedWindowMaterial || "vidrio_soda_cal"}
            unit="m²"
            icon="🪟"
            color="text-accent"
            materialLabel="Tipo de Vidrio"
            materialCategory="Vidrios"
          />
        )}
      </section>

      <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-0 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-text-primary">
          Ocupación y Cargas Internas
        </h2>
        <div>
          <label
            htmlFor="people-count"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Número de Personas
          </label>
          <input
            id="people-count"
            type="number"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right font-mono tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("numPersonas", { valueAsNumber: true })}
          />
          {errors.numPersonas && (
            <span className="text-sm text-danger">
              {errors.numPersonas.message}
            </span>
          )}
        </div>
        <div>
          <label
            htmlFor="activity-type"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Tipo de Actividad
          </label>
          <select
            id="activity-type"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("tipoActividad")}
          >
            {Object.entries(actividadesDB).map(([key, value]) => (
              <option key={key} value={key}>
                {value.nombre}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="lighting-power"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Potencia de iluminación (W)
          </label>
          <input
            id="lighting-power"
            type="number"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right font-mono tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("potenciaLuces", { valueAsNumber: true })}
          />
          {errors.potenciaLuces && (
            <span className="text-sm text-danger">
              {errors.potenciaLuces.message}
            </span>
          )}
        </div>
        <div>
          <label
            htmlFor="equipment-power"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Potencia de equipos (W)
          </label>
          <input
            id="equipment-power"
            type="number"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right font-mono tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("potenciaEquipos", { valueAsNumber: true })}
          />
          {errors.potenciaEquipos && (
            <span className="text-sm text-danger">
              {errors.potenciaEquipos.message}
            </span>
          )}
        </div>
      </section>

      <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-0 p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-text-primary">
          Condiciones de Diseño
        </h2>
        <div>
          <label
            htmlFor="indoor-temperature"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Temperatura interior (°C)
          </label>
          <input
            id="indoor-temperature"
            type="number"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right font-mono tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("temperaturaInterior", { valueAsNumber: true })}
          />
          {errors.temperaturaInterior && (
            <span className="text-sm text-danger">
              {errors.temperaturaInterior.message}
            </span>
          )}
        </div>
        <div>
          <label
            htmlFor="indoor-humidity"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Humedad Relativa Interior (%)
          </label>
          <input
            id="indoor-humidity"
            type="number"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-right font-mono tabular-nums text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("humedadRelativaInterior", { valueAsNumber: true })}
            placeholder="50% (recomendado)"
          />
          <small className="text-xs text-text-muted">
            ASHRAE recomienda 50-60% para confort
          </small>
        </div>
        <div>
          <label
            htmlFor="shielding-class"
            className="mb-1 block text-sm font-medium text-text-muted"
          >
            Clase de Protección
          </label>
          <select
            id="shielding-class"
            className="w-full rounded-md border border-border-subtle bg-surface-0 px-3 py-2 text-text-primary focus:border-focus focus:ring-1 focus:ring-focus focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            {...register("shieldingClass", { valueAsNumber: true })}
          >
            <option value="1">Sin obstrucciones (costa, campo abierto)</option>
            <option value="2">
              Ligeramente protegido (pocas obstrucciones)
            </option>
            <option value="3">Protección normal (entorno suburbano)</option>
            <option value="4">Bien protegido (entorno urbano)</option>
            <option value="5">Muy protegido (obstáculos cercanos)</option>
          </select>
          <small className="text-xs text-text-muted">
            Zonas costeras o campo abierto → selecciona 1; edificios y
            obstáculos cercanos → 5.
          </small>
        </div>
      </section>

      <button
        disabled={isSubmitting || isLoadingClimate}
        className="flex min-h-12 w-full items-center justify-center rounded-md bg-accent py-3 text-lg font-semibold text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50"
        type="submit"
      >
        {isSubmitting
          ? "Calculando…"
          : isLoadingClimate
            ? "Cargando clima…"
            : "Calcular"}
      </button>
    </form>
  );
};
