# Auditoría final Unslop

Fecha: 2026-12-02
Auditoría: `UNSLOP-FINAL.json`
Alcance: `src/web/carga-termica-frontend` (14 archivos)

## Resultado

Score global: **85/100 (B)**. La auditoría anterior (`UNSLOP-CURRENT.json`) marcó 84/B; el incremento final es de un punto.

| Pilar | Baseline | Final | Delta |
|---|---:|---:|---:|
| Color y contraste | 94 | 100 | +6 |
| Tipografía y jerarquía | 100 | 100 | 0 |
| Layout y ritmo espacial | 98 | 98 | 0 |
| Superficie y elevación | 88 | 100 | +12 |
| Copy y microcopy | 100 | 100 | 0 |
| Interacción y motion | 0 | 0 | 0 |
| Tema y tokens | 100 | 98 | -2 |

El pilar de interacción sigue en 0/F con 19 hallazgos. El auditor acumula penalizaciones por ocurrencia hasta llegar al piso de cero; por eso el score no refleja proporcionalmente que el baseline tenía 134 hallazgos UX y el actual tiene 19. De estos, 18 son SLOP-UX-009/010 de labels que la revisión manual confirmó asociados en el JSX; el hallazgo restante es un estado disabled pendiente en `SurfaceSummary.tsx`.

## Falsos positivos y excepción documentados

- **12 hallazgos SLOP-UX-009/010 en `InputForm.tsx`:** los controles reportados tienen `id` y `<label htmlFor>` coincidentes. País y ciudad registran además sus valores RHF mediante inputs ocultos `pais` y `ciudad`.
- **2 hallazgos SLOP-UX-010 en `MaterialSelector.tsx`:** ambos selects tienen IDs y etiquetas asociados.
- **4 hallazgos SLOP-UX-009 en `SurfaceInputModal.tsx`:** los cuatro inputs tienen IDs y etiquetas asociados.
- **SLOP-TOKEN-006 en `unslop-tokens.css` (`--spacing`):** Tailwind v4 usa esta variable como unidad base de espaciado; renombrarla rompería la escala. La excepción está comentada junto a la variable.

## Veredicto

La UI se migró al preset Vercel Monochrome y sus tokens semánticos.

La revisión manual confirma asociaciones de labels en los 18 controles que el auditor marca; queda un estado disabled por resolver.

El score queda en 85/B, con UX saturado en 0 por 18 falsos positivos y un hallazgo real; no se afirma cumplimiento WCAG AA global sin una verificación completa de contraste y teclado.
