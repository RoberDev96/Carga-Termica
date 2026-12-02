import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { calculateLoads } from "../../../../core/rtsEngine";
import ResultSummary from './ResultSummary';
import { DesgloseChart } from './DesgloseChart';

interface ResultsModalProps {
  results: ReturnType<typeof calculateLoads>;
  onClose: () => void;
}

export default function ResultsModal({ results, onClose }: ResultsModalProps) {
  const [active, setActive] = useState<'cooling' | 'heating'>('cooling');
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    const initialFocus = dialog?.querySelector<HTMLElement>('[aria-label="Cerrar resultados"]');
    initialFocus?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [onClose]);

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;

    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusableElements?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && (document.activeElement === firstElement || !dialogRef.current?.contains(document.activeElement))) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && (document.activeElement === lastElement || !dialogRef.current?.contains(document.activeElement))) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const formatNumber = (value: number) =>
    value.toLocaleString(undefined, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

  const totalWatts = active === 'cooling' ? results.cooling.watts : results.heating.watts;
  const totalBtu = active === 'cooling' ? results.cooling.btuH : results.heating.btuH;
  const totalTR = active === 'cooling' ? results.cooling.TR : results.heating.TR;

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const next = event.key === 'Home'
      ? 'cooling'
      : event.key === 'End'
        ? 'heating'
        : event.key === 'ArrowRight'
          ? 'heating'
          : 'cooling';
    setActive(next);
    requestAnimationFrame(() => document.getElementById(`results-tab-${next}`)?.focus());
  };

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
      <button type="button" aria-label="Cerrar modal" onClick={onClose} className="no-print absolute inset-0 bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus" />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="results-modal-title" tabIndex={-1} onKeyDown={handleDialogKeyDown} className="relative z-10 w-full max-w-4xl mx-4 rounded-2xl border border-border-subtle bg-surface-elevated shadow-lg print:shadow-none print:border-none overflow-hidden">
        <div className="flex items-center justify-between border-b border-border-subtle bg-surface-0 px-6 py-4">
          <div className="flex items-center gap-3">
            <h3 id="results-modal-title" className="text-lg font-semibold text-text-primary">Resultados</h3>
            <div className="text-sm text-text-muted">Resumen técnico</div>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Cerrar resultados" onClick={onClose} className="no-print flex min-h-11 min-w-11 items-center justify-center rounded-md text-text-primary transition-colors duration-(--duration-default) hover:bg-interactive active:scale-[0.98] active:bg-interactive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none">✕</button>
          </div>
        </div>

        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <ResultSummary watts={totalWatts} btuH={totalBtu} TR={totalTR} mode={active} />

          <div role="tablist" aria-label="Modo de cálculo" onKeyDown={handleTabKeyDown} className="flex items-center gap-2">
            <button id="results-tab-cooling" type="button" role="tab" aria-selected={active === 'cooling'} aria-controls="results-panel" tabIndex={active === 'cooling' ? 0 : -1} onClick={() => setActive('cooling')} className={`no-print flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors duration-(--duration-default) active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none ${active === 'cooling' ? 'bg-accent text-accent-foreground' : 'bg-transparent text-text-primary hover:bg-interactive active:bg-interactive'}`}>❄️ Enfriamiento</button>
            <button id="results-tab-heating" type="button" role="tab" aria-selected={active === 'heating'} aria-controls="results-panel" tabIndex={active === 'heating' ? 0 : -1} onClick={() => setActive('heating')} className={`no-print flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors duration-(--duration-default) active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:transform-none ${active === 'heating' ? 'bg-accent text-accent-foreground' : 'bg-transparent text-text-primary hover:bg-interactive active:bg-interactive'}`}>🔥 Calefacción</button>
          </div>

          <div id="results-panel" role="tabpanel" aria-labelledby={`results-tab-${active}`} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-border-subtle bg-surface-1 p-4">
              <h4 className="mb-2 text-sm font-semibold text-text-primary">Desglose</h4>
              <div className="space-y-2 text-sm text-text-muted">
                <div className="flex justify-between"><span>Transmisión</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.transmision)} W</span></div>
                <div className="flex justify-between"><span>Solar</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.solar)} W</span></div>
                <div className="flex justify-between"><span>Personas</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.personas)} W</span></div>
                <div className="flex justify-between"><span>Iluminación</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.luces)} W</span></div>
                <div className="flex justify-between"><span>Equipos</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.equipos)} W</span></div>
                <div className="flex justify-between"><span>Infiltración</span><span className="font-mono tabular-nums font-semibold text-text-primary">{formatNumber(data.infiltracion)} W</span></div>
              </div>
            </div>

            <div className="rounded-lg border border-border-subtle bg-surface-0 p-4">
              <h4 className="mb-2 text-sm font-semibold text-text-primary">Visualización</h4>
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
