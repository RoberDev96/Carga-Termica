# Notas de trabajo: Carga Térmica y rediseño UI

Fecha de actualización: 2026-12-01

Documento cronológico de lo trabajado en esta conversación. Resume las decisiones, cambios, verificaciones y pendientes para continuar el rediseño sin perder el contexto.

## 1. Documentación del proyecto

Se estudió el proyecto completo: motor en `src/core/`, interfaz React/Vite, hooks, schemas, API NASA POWER, tests y scripts.

Se reescribió el README raíz, sustituyendo la nota breve por documentación del sistema. Incluye instalación, comandos, estructura, flujo de la web, API del motor, fórmulas de transmisión/infiltración/carga latente, datos de clima y materiales, scripts, tests y limitaciones.

Puntos técnicos documentados que conviene conservar:

- La UI ejecuta `calculateLoads()` directamente en el navegador; no hay backend propio.
- Aunque el proyecto se describe como RTS, el motor actual no implementa series temporales radiantes ni perfiles horarios: es una estimación estacionaria con factores solares fijos.
- `radiacionSolar` se devuelve en los detalles, pero no se usa en la fórmula solar actual. Las propiedades SHGC/VT tampoco intervienen en el cálculo.
- NASA POWER se consulta para datos diarios 2020–2024 y el frontend calcula promedios históricos; no son temperaturas normativas de diseño.
- El botón “Exportar PDF” del modal de resultados no tenía handler; se retiró posteriormente como acción muerta.
- Los tests unitarios disponibles cubren el core; no hay suite de componentes frontend ni integración automatizada NASA.

El cambio de README raíz quedó incluido en el commit `9a0f508 docs: document Carga Térmica`.

## 2. Unslop: instalación, diagnóstico y baseline

Se verificó la instalación del paquete `unslop-mcp` v2.1.2. `init` había instalado Linear Precision en las instrucciones de agentes y había registrado configuraciones MCP nativas para Claude, OpenCode, Cursor, VS Code/Copilot, Zed, Cline, etc.

La auditoría se ejecutó solo sobre `src/web/carga-termica-frontend/`, excluyendo `node_modules`, `dist`, `.git` y `core`. Los reportes están en:

- `UNSLOP-BASELINE.json`, salida cruda de CLI.
- `UNSLOP-BASELINE.md`, resumen legible.

Baseline: 13 archivos; score **83/100 (B)**; 50 errores, 89 advertencias y 1 información. Scorecard:

| Pilar | Score | Grado | Hallazgos |
|---|---:|:---:|---:|
| Color y contraste | 94 | A | 1 |
| Tipografía y jerarquía | 100 | A+ | 0 |
| Layout y ritmo espacial | 98 | A+ | 1 |
| Superficie y elevación | 88 | B | 2 |
| Copy y microcopy | 100 | A+ | 0 |
| Interacción y motion | 0 | F | 134 |
| Tema y tokens | 100 | A+ | 0 |

Unslop calcula por ocurrencia: 12 puntos de deducción por error, 6 por warning y 2 por info, con suelo en cero. La gran concentración de advertencias repetidas por control satura el pilar UX; el 0 no es una medida proporcional de toda la calidad de la interfaz.

Hallazgos representativos: foco visible, labels no asociados, estados active/disabled, transición `all`, reduced-motion, targets no semánticos, sombras fuertes sin borde y un caso de texto gris sobre gris. Dos alertas de foco en `InputForm.tsx` eran falsos positivos sobre `input type="hidden"` de país/ciudad.

Se inspeccionó el catálogo de 10 presets y se compararon Linear Precision, Bloomberg Terminal Dense, Fintech Institutional, Swiss Editorial y Vercel Monochrome. Se eligió **Vercel Monochrome**: tema claro de alto contraste, cifras tabulares y geometría sobria para lectura técnica en oficina/campo; Linear Precision queda como fallback.

## 3. Higiene Git previa

Se detectó que `node_modules` estaba trackeado: 7.425 rutas de un índice de 7.485. No se ejecutó ninguna limpieza destructiva desde el agente. Se propuso al usuario `git rm -r --cached node_modules`; esa operación elimina rutas del índice para commits futuros, pero conserva los archivos locales. El usuario la ejecutó y el commit `c8a580d chore: stop tracking node_modules` aparece en el historial.

También se verificó:

- El cambio de core que parecía pendiente era únicamente modo de archivo (`100644 → 100755`), con cero cambios de contenido. El código de motor ya aparecía en `7a12fff`; no había commit faltante de contenido llamado “thermal load engine”.
- `.gitignore` raíz tenía añadido innecesario `.gitignore`; se recomendó restaurarlo.
- El `.env` del frontend estaba trackeado; contenía el endpoint público de NASA POWER, no una credencial. Se recomendó dejar de trackearlo y versionar un ejemplo.
- El ejemplo de entorno y los cambios de ignore quedaron asociados al commit `80133d5 chore: ignore local frontend env`.
- El checkpoint de integraciones/baseline quedó en `ed2f082 chore: add Unslop integrations and UI baseline`.
- Los commits recientes verificados incluían `e886f69 chore: update frontend assets and local config`, `94edaa6 chore: checkpoint Unslop init and UI baseline (Linear Precision)`, `9878e16 feat: update thermal load frontend` y posteriormente `f8be174 Refactor code structure for improved readability and maintainability`.

## 4. Aplicación de Vercel Monochrome y tokens

Tras verificar status limpio y `src/` limpio, se ejecutó la MCP tool `unslop_apply_preset` con `vercel-monochrome`.

El preset actualizó nueve bloques de reglas/skills:

- `AGENTS.md`, `CLAUDE.md`
- `.agents/skills/unslop/SKILL.md`, `.claude/skills/unslop/SKILL.md`
- `.clinerules`, `.cursorrules`, `.windsurfrules`
- `.cursor/rules/unslop.mdc`, `.github/copilot-instructions.md`

Las configuraciones MCP/plugin existentes quedaron sin cambios. No se tocaron `tailwind.config.js`, `src/index.css` ni componentes en el paso de aplicación.

Se exportó `src/web/carga-termica-frontend/src/styles/unslop-tokens.css`. El CLI no tenía flag `--static`; se cambió manualmente a `@theme static` para garantizar emisión de tokens no consumidos, con un comentario explicativo. El archivo incluye `@theme`, aliases `:root` y una paleta `.dark`.

El archivo se importó desde `src/index.css` inmediatamente después de `@import "tailwindcss";`. El build confirmó que Tailwind v4 procesa el tema.

## 5. Bloque 2: shell global

Cambios:

- `src/index.css`: importa Geist/Geist Mono junto a Inter/Fira Code y aplica `bg-surface-0 font-body text-text-primary` al body.
- `src/web/carga-termica-frontend/src/App.tsx`: el shell usa `bg-surface-1` (#fafafa) para contrastar con el formulario blanco; `min-h-screen`, ancho, grilla y spacing se conservaron.
- `tailwind.config.js` no se modificó.

En navegador se verificó body blanco/negro, font-family Geist cargada, shell gris muy claro, tarjeta blanca y ausencia de overflow horizontal a 375 px. La fuente global sí afecta la tipografía heredada de hijos; no se migraron sus clases.

Commit propuesto, nunca ejecutado:

```bash
git add .agents/skills/unslop/SKILL.md .claude/skills/unslop/SKILL.md .clinerules .cursor/rules/unslop.mdc .cursorrules .github/copilot-instructions.md .windsurfrules AGENTS.md CLAUDE.md src/web/carga-termica-frontend/src/styles/unslop-tokens.css src/web/carga-termica-frontend/src/index.css && git commit -m "chore(unslop): apply Vercel Monochrome preset, tokens, and import"
```

## 6. Bloques 3.1–3.4: formulario, controles y motion

### Labels y foco

En `InputForm.tsx` se asociaron 12 controles visibles con `htmlFor`/`id`: nombre de proyecto, país, ciudad, altura, área de piso, clase de protección, personas, actividad, potencia de iluminación, potencia de equipos, temperatura interior y humedad interior.

Se dejaron intactos los inputs hidden de país/ciudad y sus registros RHF. Se añadió foco con los tokens `focus-visible:border-focus`, `focus-visible:ring-2 focus-visible:ring-focus` y ring de botón con offset.

### SurfaceSummary

El trigger tenía un botón envolvente y un `div onClick` interno; ambos disparaban el mismo `setState(true)`. Se convirtió `SurfaceSummary.tsx` en un único `<button type="button">` con nombre accesible, estados y tokens; se retiraron los wrappers de InputForm.

La activación del botón con click DOM y Enter abrió un modal y un overlay. La comprobación no fue con puntero físico porque la pestaña compartida estaba oculta. Después de la refactorización se verificó que el botón no contiene botones anidados.

### Estados e interacción

- Inputs/selects de `InputForm` y modales: hover, active, focus-visible y variantes disabled; disabled real para cargas/casos aplicables.
- Calcular se deshabilita con `isSubmitting || isLoadingClimate` y muestra “Calculando…”/“Cargando clima…”. Se preservaron `register`, nombres y `handleSubmit`.
- Loading clima tiene `role="status"`; error clima tiene `role="alert"`.
- `MaterialSelector` asocia sus dos labels, usa IDs únicos y deshabilita selects cuando faltan categorías/materiales.
- Inputs de orientación en `SurfaceInputModal` tienen IDs únicos por instancia, labels y unidades. Aplicar tiene disabled real sin material.
- `ResultsModal`: se retiró “Exportar PDF” porque no tenía handler; Cerrar tiene nombre y target; los modos son tabs con `aria-selected`, `tabpanel`, roving tabindex y soporte ArrowLeft/ArrowRight/Home/End. Se evitó editar el cuerpo del modal por la restricción de alcance.
- `tabular-nums` se aplicó a números del formulario, superficies, selector y `ResultsDisplay`.

### Motion

Se añadió en `src/index.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Se reemplazaron las transiciones `all` dentro del alcance por propiedades específicas y 120 ms; modales y spinner respetan reduced-motion. La CLI/editor recomienda la forma Tailwind `duration-(--duration-default)`, ya normalizada.

## 7. Verificación del Bloque 3

- `pnpm build` pasó varias veces. Último build registrado tras los cambios de hover: **0**, 5.60 s; persiste el warning de chunks >500 kB.
- `git diff --check` pasó.
- `SurfaceSummary`: un modal tras click y uno tras Enter; el botón es único, sin botón interno.
- Material Apply está realmente disabled sin material; Tab lo omite.
- Resultados: en un cálculo real, el tablist inicia con Enfriamiento seleccionado; ArrowRight selecciona Calefacción y mueve el foco. `aria-selected` y `tabIndex` se actualizan.
- Reduced-motion emulado en navegador: el modal computa `animation-duration` y `transition-duration` de 0.01 ms.
- Hidden inputs de país/ciudad no aparecen en el diff.
- No se ejecutaron tests unitarios ni una nueva auditoría Unslop en estos cambios UI.
- No se ejecutó ningún commit.

## 8. Pendientes y límites de alcance

El último quality scan de clases todavía muestra slate en el cuerpo de `ResultsModal.tsx`. Se dejó sin migrar porque la instrucción limita ese archivo a botones/tabs. `ResultSummary.tsx` y `DesgloseChart.tsx` también se excluyeron: siguen pendientes sus tokens/tabular figures; el gráfico conserva hex de series. Por esto no se puede afirmar que todo el frontend cumpla todavía cero colores hardcoded/slate o tabular-nums universal.

El backdrop clicable de `ResultsModal` continúa siendo un `div`; no se cambió porque está fuera del límite “solo botones/tabs”. Tampoco se tocó una implementación de Escape/focus trap; las modificaciones no alteran ese comportamiento.

Estimación sobre los hallazgos del baseline, no re-auditada:

- `UX-009/010`: hasta 18 asociaciones label-control corregidas entre InputForm, modal de superficies y selector.
- `UX-003`: alrededor de 26 focos visibles corregidos; quedan dos falsos positivos hidden y dos hallazgos de DesgloseChart fuera de alcance.
- `UX-005`: aproximadamente 28/30 corregidos; DesgloseChart permanece pendiente.
- `UX-006`: aproximadamente 26/28; los dos del gráfico siguen pendientes.
- `UX-007`: 7/7 transiciones `all` del baseline tratadas.
- `UX-008`: 12/12 reciben soporte reduced-motion.
- `UX-001`: SurfaceSummary se corrigió; el backdrop de ResultsModal sigue pendiente.

El score UX podría subir aproximadamente a 16/100 y el global a 85/100 usando el esquema de penalizaciones del auditor. Es solo estimación; hay que correr auditoría para medirlo.

## 9. Estado Git más reciente observado

Al terminar las comprobaciones, el status de los archivos UI del bloque era:

- Modificados: `InputForm.tsx`, `SurfaceSummary.tsx`, `SurfaceInputModal.tsx`, `MaterialSelector.tsx`, `ResultsModal.tsx`, `ResultsDisplay.tsx`, `src/index.css`.
- `App.tsx` y los nueve archivos de reglas/token siguen siendo cambios previos de Bloques 1–2.
- No se modificaron `ResultSummary.tsx`, `DesgloseChart.tsx`, hooks, schemas ni `src/core/**`.

El contexto más reciente avisa que hubo ediciones posteriores del usuario/formatter en `SurfaceInputModal.tsx`, `ResultsModal.tsx`, `MaterialSelector.tsx` e `InputForm.tsx`. Revisar sus diffs antes de seguir o reescribirlos; ejecutar `pnpm build` de nuevo tras esas ediciones.

Commit propuesto para los cambios actuales de InputForm/SurfaceSummary, no ejecutado:

```bash
git add src/web/carga-termica-frontend/src/components/InputForm.tsx src/web/carga-termica-frontend/src/components/SurfaceSummary.tsx && git commit -m "feat(ui): accessible labels and focus-visible in InputForm"
```

Advertencia: esos dos archivos ya contienen también cambios posteriores 3.3/3.4; el comando comprometería el diff completo actual de ambos. Para separar estrictamente los bloques, stagear hunks de forma interactiva.

## 10. Siguiente paso sugerido

1. Revisar los cuatro archivos con ediciones recientes del usuario/formatter y volver a compilar.
2. Decidir si se amplía alcance a `ResultsModal` (backdrop/cuerpo), `ResultSummary` y `DesgloseChart` para completar cero slate/hex y tabular figures universal.
3. Re-ejecutar auditoría estática y comparar contra `UNSLOP-BASELINE.json`.
4. Después preparar el commit del bloque y entrar a la migración visual final de resultados/gráficos.
