# Notas sobre falsos positivos del auditor Unslop

Fecha: 2026-12-02  
Baseline: `UNSLOP-BASELINE.json` (83/B)  
Estado actual: `UNSLOP-CURRENT.json` (según la última auditoría disponible)

## Falsos positivos verificados

### SLOP-UX-009 / SLOP-UX-010 en `InputForm.tsx` (12 hallazgos)

El auditor marca 12 controles como “sin label asociado”. La verificación manual del JSX (2026-12-02) confirma:

- Los 12 controles tienen `<label htmlFor="X">` e `id="X"` coincidentes.
- Los `<select>` de país y ciudad no tienen `name` de RHF directamente; el registro se hace mediante `<input type="hidden">` con `pais` y `ciudad`. El auditor probablemente cruza por `name` y no encuentra coincidencia.
- Los otros 10 controles (inputs y selects) tienen `id`/`htmlFor` válidos, pero el auditor no resuelve la asociación estática.

**Decisión:** no se aplican cambios. Los 12 hallazgos se aceptan como falsos positivos del analizador estático. La asociación está presente en el JSX; la verificación con lector de pantalla y DevTools > Accessibility > Name fue reportada previamente, pero no se repitió en esta revisión.

## Notas de deuda técnica del auditor

### SLOP-TOKEN-006 en `unslop-tokens.css:48` (`--spacing`)

El auditor marca `--spacing` como “nombre no semántico”. Tailwind v4 lo usa como unidad base de la escala de espaciado (`node_modules/tailwindcss/theme.css:325`). Renombrarlo rompe utilidades como `p-4` y `gap-6`.

**Decisión:** se deja `--spacing` como está, con un comentario en `unslop-tokens.css` que explica la excepción. El pilar de tokens queda en 98/100 por este hallazgo del analizador.
