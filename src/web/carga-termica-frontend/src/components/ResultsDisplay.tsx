import type { calculateLoads } from "../../../../core/rtsEngine";
import { DesgloseChart } from "./DesgloseChart";
export { default as ResultsSkeleton } from "./ResultsSkeleton";

interface ResultsDisplayProps {
  results: ReturnType<typeof calculateLoads>;
  unidad?: "W" | "BTU/h";
}

const ResultsDisplay = ({ results, unidad = "W" }: ResultsDisplayProps) => {
  const { cooling, heating } = results;

  const formatNumber = (value: number) =>
    value.toLocaleString(undefined, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

  const coolingPeopleLoad =
    results.cooling.desglose.cargaSensiblePersonas +
    results.cooling.desglose.cargaLatentePersonas;
  const heatingPeopleLoad =
    results.heating.desglose.cargaSensiblePersonas +
    results.heating.desglose.cargaLatentePersonas;

  const coolingInfiltrationLoad =
    results.cooling.desglose.infiltracion +
    results.cooling.desglose.cargaLatenteInfiltracion;
  const heatingInfiltrationLoad =
    results.heating.desglose.infiltracion +
    results.heating.desglose.cargaLatenteInfiltracion;

  const coolingBaseTotal =
    cooling.desglose.transmision +
    cooling.desglose.solar +
    coolingPeopleLoad +
    cooling.desglose.luces +
    cooling.desglose.equipos +
    coolingInfiltrationLoad;

  const heatingBaseTotal =
    heating.desglose.transmision -
    heating.desglose.solar +
    heatingPeopleLoad +
    heating.desglose.luces +
    heating.desglose.equipos +
    heatingInfiltrationLoad;

  const coolingSafetyFactor = cooling.watts - coolingBaseTotal;
  const heatingSafetyFactor = heating.watts - heatingBaseTotal;

  const coolingData = {
    transmision: cooling.desglose.transmision,
    solar: cooling.desglose.solar,
    personas: coolingPeopleLoad,
    luces: cooling.desglose.luces,
    equipos: cooling.desglose.equipos,
    infiltracion: coolingInfiltrationLoad,
    factorSeguridad: coolingSafetyFactor,
  };

  const heatingData = {
    transmision: heating.desglose.transmision,
    solar: -heating.desglose.solar,
    personas: heatingPeopleLoad,
    luces: heating.desglose.luces,
    equipos: heating.desglose.equipos,
    infiltracion: heatingInfiltrationLoad,
    factorSeguridad: heatingSafetyFactor,
  };

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-0 p-6 shadow-sm transition-shadow duration-(--duration-default) hover:shadow-md motion-reduce:transition-none">
      <h2 className="mb-5 border-b border-border-subtle pb-3 text-xl font-bold text-text-primary">
        Resulado del Calculo
      </h2>
      <section className="mb-6 rounded-lg bg-info/10 p-4">
        <label className="flex items-center gap-2 text-lg font-bold text-info">
          ❄️ Enfriamiento (Verano)
        </label>
        <p className="mt-3 text-3xl font-bold font-mono tabular-nums text-accent">
          watts: {formatNumber(results.cooling.watts)}{" "}
        </p>
        <p className="text-3xl font-bold font-mono tabular-nums text-accent">
          BTH/h: {formatNumber(results.cooling.btuH)}
        </p>
        <p className="text-3xl font-bold font-mono tabular-nums text-accent">
          Toneladas: {formatNumber(results.cooling.TR)} TR
        </p>

        <h3 className="mt-3 border-t border-info/30 pt-3 text-sm font-semibold tracking-wide text-text-muted uppercase">
          Desglose
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 md:grid-cols-2">
          {" "}
          {/* contenedor layout */}
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Transmision:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.cooling.desglose.transmision)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga solar:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.cooling.desglose.solar)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por persona:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(coolingPeopleLoad)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga iluminacion:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.cooling.desglose.luces)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por Equipos:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.cooling.desglose.equipos)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por infiltracion:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(coolingInfiltrationLoad)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Factor de seguridad:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(coolingSafetyFactor)} W
            </span>
          </p>
        </div>
      </section>
      <div className="my-4 h-px bg-interactive" /> {/* contenedor layout */}
      <section className="mb-6 rounded-lg bg-warning/10 p-4">
        <label className="flex items-center gap-2 text-lg font-bold text-warning">
          🔥 Calefaccion (Invierno)
        </label>
        <p className="mt-3 text-3xl font-bold font-mono tabular-nums text-accent">
          watts: {formatNumber(results.heating.watts)}
        </p>
        <p className="text-3xl font-bold font-mono tabular-nums text-accent">
          BTU/h: {formatNumber(results.heating.btuH)}
        </p>
        <p className="text-3xl font-bold font-mono tabular-nums text-accent">
          Toneladas: {formatNumber(results.heating.TR)} TR
        </p>

        <h3 className="mt-3 border-t border-warning/30 pt-3 text-sm font-semibold tracking-wide text-text-muted uppercase">
          Desglose
        </h3>
        <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 md:grid-cols-2">
          {" "}
          {/* contenedor layout */}
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Transmision:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.heating.desglose.transmision)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Ganancia solar:{" "}
            <span className="font-mono tabular-nums font-semibold text-success">
              -{formatNumber(results.heating.desglose.solar)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por persona:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(heatingPeopleLoad)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga iluminacion:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.heating.desglose.luces)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por Equipos:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(results.heating.desglose.equipos)} W{" "}
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Carga por infiltracion:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(heatingInfiltrationLoad)} W
            </span>
          </p>
          <p className="flex items-center justify-between gap-4 text-sm text-text-muted">
            Factor de seguridad:{" "}
            <span className="font-mono tabular-nums font-semibold text-text-primary">
              {formatNumber(heatingSafetyFactor)} W
            </span>
          </p>
        </div>
      </section>
      <section className="rounded-lg bg-surface-1 p-4">
        <h2 className="mb-3 text-sm font-semibold tracking-wide text-text-muted uppercase">
          📐 Detalles Tecnicos
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {" "}
          {/* contenedor layout */}
          <p className="flex justify-between gap-3 text-xs text-text-muted">
            U-Valor:
            <span className="font-mono tabular-nums font-medium text-text-primary">
              {formatNumber(results.cooling.detalles.uValor)} W/m²K
            </span>
          </p>
          <p className="flex justify-between gap-3 text-xs text-text-muted">
            ΔT enfriamiento:{" "}
            <span className="font-mono tabular-nums font-medium text-text-primary">
              {formatNumber(results.cooling.detalles.deltaT)} °C
            </span>
          </p>
          <p className="flex justify-between gap-3 text-xs text-text-muted">
            ΔT calentamiento:{" "}
            <span className="font-mono tabular-nums font-medium text-text-primary">
              {formatNumber(results.heating.detalles.deltaT)} °C
            </span>
          </p>
        </div>
      </section>
      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <DesgloseChart
          data={coolingData}
          title="❄️ Desglose - Enfriamiento (Verano)"
          type="cooling"
          unidad={unidad}
        />
        <DesgloseChart
          data={heatingData}
          title="🔥 Desglose - Calefacción (Invierno)"
          type="heating"
          unidad={unidad}
        />
      </div>
    </div>
  );
};

export default ResultsDisplay;
