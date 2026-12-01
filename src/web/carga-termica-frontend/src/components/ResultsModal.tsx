import { useState } from 'react';
import type { calculateLoads } from "../../../../core/rtsEngine";
import ResultSummary from './ResultSummary';
import { DesgloseChart } from './DesgloseChart';

interface ResultsModalProps {
  results: ReturnType<typeof calculateLoads>;
  onClose: () => void;
}

export default function ResultsModal({ results, onClose }: ResultsModalProps) {
  const [active, setActive] = useState<'cooling' | 'heating'>('cooling');

  const formatNumber = (value: number) =>
    value.toLocaleString(undefined, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

  const totalWatts = active === 'cooling' ? results.cooling.watts : results.heating.watts;
  const totalBtu = active === 'cooling' ? results.cooling.btuH : results.heating.btuH;
  const totalTR = active === 'cooling' ? results.cooling.TR : results.heating.TR;

  const data = active === 'cooling' ? (() => {
    const transmision = results.cooling.desglose.transmision;
    const solar = results.cooling.desglose.solar;
    const personas = results.cooling.desglose.cargaSensiblePersonas + results.cooling.desglose.cargaLatentePersonas;
    const luces = results.cooling.desglose.luces;
    const equipos = results.cooling.desglose.equipos;
    const infiltracion = results.cooling.desglose.infiltracion + results.cooling.desglose.cargaLatenteInfiltracion;
    const factorSeguridad = results.cooling.watts - (transmision + solar + personas + luces + equipos + infiltracion);
    return { transmision, solar, personas, luces, equipos, infiltracion, factorSeguridad };
  })() : (() => {
    const transmision = results.heating.desglose.transmision;
    const solar = -results.heating.desglose.solar;
    const personas = results.heating.desglose.cargaSensiblePersonas + results.heating.desglose.cargaLatentePersonas;
    const luces = results.heating.desglose.luces;
    const equipos = results.heating.desglose.equipos;
    const infiltracion = results.heating.desglose.infiltracion + results.heating.desglose.cargaLatenteInfiltracion;
    const factorSeguridad = results.heating.watts - (transmision + solar + personas + luces + equipos + infiltracion);
    return { transmision, solar, personas, luces, equipos, infiltracion, factorSeguridad };
  })();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-slate-900">Resultados</h3>
            <div className="text-sm text-slate-500">Resumen técnico</div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-3 py-1 rounded-md bg-slate-100 text-slate-700">📄 Exportar PDF</button>
            <button onClick={onClose} className="px-3 py-1 rounded-md bg-transparent text-slate-700">✕</button>
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <ResultSummary watts={totalWatts} btuH={totalBtu} TR={totalTR} />

          <div className="flex items-center gap-3">
            <button onClick={() => setActive('cooling')} className={`px-3 py-1 rounded-md text-sm font-medium ${active==='cooling' ? 'bg-blue-600 text-white' : 'text-slate-700 bg-transparent'}`}>❄️ Enfriamiento</button>
            <button onClick={() => setActive('heating')} className={`px-3 py-1 rounded-md text-sm font-medium ${active==='heating' ? 'bg-orange-500 text-white' : 'text-slate-700 bg-transparent'}`}>🔥 Calefacción</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-slate-100 bg-slate-50">
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Desglose</h4>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between"><span>Transmisión</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.transmision)} W</span></div>
                <div className="flex justify-between"><span>Solar</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.solar)} W</span></div>
                <div className="flex justify-between"><span>Personas</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.personas)} W</span></div>
                <div className="flex justify-between"><span>Iluminación</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.luces)} W</span></div>
                <div className="flex justify-between"><span>Equipos</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.equipos)} W</span></div>
                <div className="flex justify-between"><span>Infiltración</span><span className="mono-fira font-semibold text-slate-800">{formatNumber(data.infiltracion)} W</span></div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-slate-100 bg-white">
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Visualización</h4>
              <div>
                <DesgloseChart data={data} title={active==='cooling' ? 'Enfriamiento' : 'Calefacción'} type={active==='cooling' ? 'cooling' : 'heating'} unidad={'W'} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
