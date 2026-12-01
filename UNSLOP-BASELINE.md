# Unslop UI Baseline

## Alcance

- Auditor: `unslop-mcp@2.1.2`, auditoría estática de 72 reglas en siete pilares.
- Objetivo: `src/web/carga-termica-frontend/`.
- Archivos analizados: 13.
- Exclusiones: `node_modules`, `dist`, `.git` y `core`.
- Resultado: 83/100, grado B; 50 errores, 89 advertencias y 1 información (140 hallazgos en total).
- Las etiquetas P1 de abajo son una priorización para el equipo: la herramienta informa `error`, `warning` e `info`, no P0/P1. No hubo severidad P0 emitida por el auditor.

La misma auditoría se ejecutó vía MCP y CLI; score, pilares y recuentos coinciden. El resultado JSON de CLI se conserva íntegro en [`UNSLOP-BASELINE.json`](UNSLOP-BASELINE.json).

## Scorecard 7 pilares

| Pilar | Código | Score | Grado | Hallazgos |
|---|---|---:|:---:|---:|
| Color y contraste | `SLOP-COLOR` | 94 | A | 1 |
| Tipografía y jerarquía | `SLOP-TYPE` | 100 | A+ | 0 |
| Layout y ritmo espacial | `SLOP-LAYOUT` | 98 | A+ | 1 |
| Superficie y elevación | `SLOP-SURFACE` | 88 | B | 2 |
| Copy y microcopy | `SLOP-COPY` | 100 | A+ | 0 |
| Interacción y motion | `SLOP-UX` | 0 | F | 134 |
| Tema y arquitectura de tokens | `SLOP-TOKEN` | 100 | A+ | 0 |

El principal descenso del score viene de interacción y motion: foco visible, estados de controles, semántica de targets clicables, etiquetas y comportamiento de movimiento reducido. No es principalmente una penalización por usar una paleta clara en vez del preset oscuro.

## Top hallazgos P0/P1

Todos los siguientes fueron emitidos como `error` por el auditor y se priorizan como P1. Se eligen por impacto de teclado, accesibilidad y operación; el orden no implica que la regla de la herramienta tenga prioridad P0/P1.

| Prioridad | Archivo:línea | Regla | Por qué duele |
|:---:|---|---|---|
| P1 | [ResultsModal.tsx:46](src/web/carga-termica-frontend/src/components/ResultsModal.tsx#L46) | `SLOP-UX-001` — target clicable no semántico | El backdrop cierra el modal con un `div` clicable; no ofrece por sí mismo foco ni activación por teclado. |
| P1 | [SurfaceSummary.tsx:21](src/web/carga-termica-frontend/src/components/SurfaceSummary.tsx#L21) | `SLOP-UX-001` — target clicable no semántico | La tarjeta de resumen abre la edición, pero como `div` no se anuncia ni se opera como botón. |
| P1 | [InputForm.tsx:167](src/web/carga-termica-frontend/src/components/InputForm.tsx#L167) | `SLOP-UX-009` — input sin etiqueta asociada | El nombre de proyecto tiene una etiqueta visual, pero no asociación semántica persistente para tecnologías de asistencia. |
| P1 | [InputForm.tsx:173](src/web/carga-termica-frontend/src/components/InputForm.tsx#L173) | `SLOP-UX-010` — select sin etiqueta asociada | El selector de país puede no anunciar su propósito de forma fiable a lectores de pantalla. |
| P1 | [InputForm.tsx:194](src/web/carga-termica-frontend/src/components/InputForm.tsx#L194) | `SLOP-UX-010` — select sin etiqueta asociada | El selector de ciudad pierde contexto accesible precisamente en un paso clave del flujo climático. |
| P1 | [InputForm.tsx:302](src/web/carga-termica-frontend/src/components/InputForm.tsx#L302) | `SLOP-UX-009` — input sin etiqueta asociada | Altura del edificio depende del placeholder para dar contexto; el placeholder no sustituye una etiqueta. |
| P1 | [InputForm.tsx:311](src/web/carga-termica-frontend/src/components/InputForm.tsx#L311) | `SLOP-UX-009` — input sin etiqueta asociada | El área de piso es un dato de entrada del cálculo y debe conservar su nombre accesible al editarse. |
| P1 | [InputForm.tsx:322](src/web/carga-termica-frontend/src/components/InputForm.tsx#L322) | `SLOP-UX-010` — select sin etiqueta asociada | La clase de protección afecta el caudal de infiltración; su selector requiere un nombre accesible inequívoco. |
| P1 | [DesgloseChart.tsx:145](src/web/carga-termica-frontend/src/components/DesgloseChart.tsx#L145) | `SLOP-UX-003` — falta foco visible | El cambio de vista del gráfico no comunica claramente el foco de teclado, dificultando alternar barras/torta sin ratón. |
| P1 | [DesgloseChart.tsx:155](src/web/carga-termica-frontend/src/components/DesgloseChart.tsx#L155) | `SLOP-UX-003` — falta foco visible | El segundo modo de gráfico tiene el mismo problema; navegación por teclado no identifica con claridad el control activo. |

Hay errores adicionales de foco visible, etiquetas, motion y controles. El top 10 no pretende reducir los 50 errores del informe crudo a solo diez.

## Anti-slop tells

- `SLOP-SURFACE-005` y `slop/raw-elevation`: los modales de resultados y superficies usan `shadow-2xl` sin un borde/token de elevación que lo ancle. La herramienta cuenta las dos reglas en cada superficie.
- `SLOP-COLOR-004`: texto gris sobre gris en [SurfaceInputModal.tsx:182](src/web/carga-termica-frontend/src/components/SurfaceInputModal.tsx#L182); se reporta como “Muddy gray-on-gray text”.
- `SLOP-LAYOUT-006`: la grilla de [App.tsx:27](src/web/carga-termica-frontend/src/App.tsx#L27) usa una plantilla y ritmo arbitrarios; es una observación `info`, no error.
- Hay un gradiente en el CTA **Calcular** ([InputForm.tsx:380](src/web/carga-termica-frontend/src/components/InputForm.tsx#L380)) y un divisor degradado en la vista alternativa `ResultsDisplay`; el auditor no los marca como gradientes decorativos.
- El análisis no detectó problemas de tipografía ni copy: `SLOP-TYPE` y `SLOP-COPY` puntúan 100. No hay hallazgos reportados de tipografía display, copy genérico o tarjetas simétricas.

## Comparativa de presets

| Preset | Qué gana frente a Linear Precision | Qué pierde frente a Linear Precision en este proyecto |
|---|---|---|
| **Linear Precision** (actual) | Densidad compacta, tokens claros y controles de 32–40 px; lenguaje de producto operativo. | Oscuro e índigo por defecto: menos cómodo para lectura prolongada con luz diurna; Inter/system no aporta una jerarquía numérica especializada por sí sola. |
| **Bloomberg Terminal Dense** | Alineación tabular explícita, 24 columnas y controles de alta densidad; muy eficaz para comparar cifras y desglose técnico. | Base tipográfica de 12 px y tema oscuro; eleva el riesgo de lectura fatigosa, errores en inputs y poca comodidad en campo/móvil. |
| **Fintech Institutional** | `tabular-nums`, IBM Plex Mono para datos, semántica numérica fuerte y jerarquía con superficies escalonadas. | También es oscuro; verde bosque, esmeralda y latón evocan finanzas y pueden codificar datos de forma innecesaria para HVAC. |
| **Swiss Editorial** | Tema claro/oscuro, retícula de 12 columnas, reglas nítidas, números tabulares y mejor lectura en oficina iluminada. | Serif editorial y escala más amplia; papel cálido y gaps de 24 px consumen espacio en un formulario operativo denso. |
| **Vercel Monochrome** | Tema claro y oscuro, contraste blanco/negro, `tabular-nums`, foco nítido y color reservado para estado/acción; encaja con lectura de datos. | Su retícula y gaps de 24 px pueden resultar demasiado aireados para muchas entradas; la familia Geist puede no estar cargada y caer en fallback. |

## Recomendación

**Vercel Monochrome**: ofrece estructura geométrica, números tabulares y tema claro de alto contraste para el público ingenieril, el formulario denso, el modal con W/BTU/h/TR y la lectura fiable de cifras tanto en oficina como en campo.

La recomendación es de dirección visual, no autorización para aplicar el preset automáticamente. Al adaptarlo, conviene reducir el espacio de formulario donde haga falta y validar contraste real, tamaño táctil, zoom y desbordamiento en móvil.

## Riesgos / notas

- El auditor es estático y no evalúa screenshots, tema del sistema, contraste real de cada combinación renderizada, zoom ni legibilidad física en campo.
- Reportó algunos `<input type="hidden">` como carentes de foco visible en `InputForm.tsx:172` y `:193`; probablemente son falsos positivos del análisis de controles, no elementos interactivos que deban recibir foco.
- La etiqueta visual de varios campos puede existir, pero el detector exige que esté asociada semánticamente al control; revisar JSX antes de tratarlo como un problema solo de estilo.
- Se auditaron 13 archivos de interfaz. Se excluyeron `node_modules`, `dist`, `.git` y `core`; no se evaluó el motor de cálculo.
- No se modificaron componentes, estilos ni tokens durante esta fase. El JSON y este Markdown son los únicos artefactos de baseline solicitados.