# Carga Térmica 

Aplicación web y motor TypeScript para estimar cargas térmicas de refrigeración y calefacción de un edificio. El usuario introduce superficies por orientación, materiales, ocupación, condiciones interiores y ubicación; la aplicación devuelve potencias en W, BTU/h y toneladas de refrigeración (TR), con un desglose por contribución.

El proyecto está organizado como un workspace pnpm: el motor está en `src/core/` y la interfaz React/Vite en `src/web/carga-termica-frontend/`. El frontend importa y ejecuta el motor directamente; no hay un servidor backend propio.

> **Alcance del cálculo:** aunque el módulo del motor se llama `rtsEngine.ts`, no implementa series temporales radiantes ni perfiles horarios. Calcula cargas estacionarias con factores solares fijos por orientación. Los resultados son estimaciones y deben verificarse antes de usarse para diseño o selección definitiva de equipos.

## Requisitos e instalación

- Node.js compatible con Vite 8.
- pnpm.
- Conexión a Internet para cargar datos de países/ciudades y consultar NASA POWER desde el navegador.

Desde la raíz del repositorio:

```bash
# Clonar el repositorio
git clone <https://github.com/RoberDev96/Carga-Termica>
cd carga-termica

# Instalar dependencias (workspace root + frontend)
pnpm install
pnpm dev
```

Vite muestra la dirección local en la terminal; normalmente es `http://localhost:5173`. Para compilar y previsualizar la versión de producción:

```bash
pnpm build
pnpm --dir src/web/carga-termica-frontend preview
```

### Datos climáticos en la web

El frontend tiene configurado `VITE_API_BASE_URL` en `src/web/carga-termica-frontend/.env`, apuntando al endpoint diario de NASA POWER:

```dotenv
VITE_API_BASE_URL=https://power.larc.nasa.gov/api/temporal/daily/point
```

Vite expone las variables con prefijo `VITE_` al código del navegador. Para cambiar el endpoint localmente, se puede definir la variable en `src/web/carga-termica-frontend/.env.local`. Las solicitudes se hacen directamente desde el navegador: se necesita acceso al servicio externo y que la petición esté permitida por el navegador/CORS.

## Uso de la aplicación

1. Selecciona país y ciudad. La lista se obtiene del paquete `@countrystatecity/countries` incluido en el frontend.
2. Al seleccionar una ciudad con coordenadas válidas, la aplicación solicita datos diarios a NASA POWER para el periodo fijo 2020–2024. Calcula promedios de máximas de verano (junio–agosto), mínimas de invierno (diciembre–febrero), radiación, humedad, presión y viento.
3. Introduce o ajusta áreas de muros y ventanas para norte, sur, este y oeste; elige materiales, actividad y cargas de iluminación/equipos, además de las condiciones interiores y parámetros de infiltración.
4. Pulsa **Calcular**. El esquema Zod valida los campos y `calculateLoads()` calcula refrigeración y calefacción.
5. El modal de resultados permite alternar entre ambos casos y muestra totales, desglose y gráficos de barras o sectores.

## Interfaz de usuario

La interfaz sigue el preset Vercel Monochrome de Unslop. Los tokens de color, tipografía, superficies y espaciado están definidos en `src/web/carga-termica-frontend/src/styles/unslop-tokens.css`.

El flujo de uso es:

1. Seleccionar país y ciudad; al elegir una ubicación con coordenadas válidas, la aplicación carga datos climáticos históricos automáticamente.
2. Completar las superficies de muros y ventanas por orientación, seleccionar materiales y proporcionar los datos de ocupación, iluminación, equipos e infiltración.
3. Calcular las cargas y revisar refrigeración o calefacción en un modal con totales, desglose por contribución y gráficos.
4. Tratar los resultados como estimaciones basadas en promedios históricos y factores fijos; deben verificarse antes de usarse para diseño o selección definitiva de equipos.

La interfaz indica que el cálculo es una estimación estacionaria. No presenta el motor como una implementación del método RTS.

Las temperaturas, humedad, presión, radiación y viento que devuelve NASA POWER son promedios derivados de datos históricos, no valores de diseño normativos. El periodo está fijado en `nasaPowerApi.ts`; no es configurable desde la interfaz.

## Estructura del proyecto

```text
src/
	core/
		rtsEngine.ts                 Cálculo de refrigeración y calefacción
		infiltrationModel.ts         Estimación de infiltración tipo LBL
		latentLoad.ts                Carga latente asociada a infiltración
		interfaces.ts                Tipos del motor y BuildingConfig
		constants.ts                 Resistencias y factores por defecto
		database.ts                  Ciudades, materiales y factores solares
		materialsASHRAE.json         Catálogo de materiales importado
		materialImporter.ts          Conversión del catálogo al modelo del motor
		actividadesPersBD.ts         Ganancias sensibles/latentes por actividad
		__tests__/                   Pruebas unitarias del motor e infiltración
	web/carga-termica-frontend/
		src/
			App.tsx                    Formulario y estado de resultados
			components/                Formulario, superficies y presentación
			hooks/                     Datos de ubicación, clima y materiales
			lib/nasaPowerApi.ts        Consulta y procesamiento de NASA POWER
			schemas/form.ts            Validación de entradas con Zod
scripts/                         Informes y ejecuciones por lotes
```

## Arquitectura y módulos

### Motor (`src/core`)

- [`interfaces.ts`](src/core/interfaces.ts) define `BuildingConfig`, materiales, clima, propiedades de vidrio y actividades. `BuildingConfig` contiene áreas en m², potencias en W, temperaturas en °C, humedades relativas en %, presión en kPa, velocidad en m/s, altura en m y clase de protección de 1 a 5.
- [`rtsEngine.ts`](src/core/rtsEngine.ts) exporta `calcularUValor()`, `calculateCoolingLoad()`, `calculateHeatingLoad()` y `calculateLoads()`. La última función ejecuta ambos cálculos y retorna `{ cooling, heating }`.
- [`infiltrationModel.ts`](src/core/infiltrationModel.ts) estima área efectiva de fugas (ELA), tasa de infiltración y caudal en m³/h usando velocidad del viento, diferencia de temperatura, altura, área de piso y clase de protección.
- [`latentLoad.ts`](src/core/latentLoad.ts) calcula razón de humedad y carga latente asociada al caudal infiltrado.
- [`database.ts`](src/core/database.ts) contiene ciudades con temperaturas de diseño, un catálogo local de materiales complementado por los materiales importados y factores solares por orientación.
- [`materialImporter.ts`](src/core/materialImporter.ts) convierte materiales de `materialsASHRAE.json` a `MaterialData`. Si el JSON no trae resistencia pero sí conductividad y espesor, calcula `R = espesor / conductividad`; si tampoco puede calcularla, usa `0.5 m²·K/W` como valor de reserva.
- [`actividadesPersBD.ts`](src/core/actividadesPersBD.ts) almacena ganancias de calor sensible y latente por persona para actividades predefinidas.
- [`constants.ts`](src/core/constants.ts) define resistencias superficiales y valores por defecto, incluido el factor de seguridad del 20 %.

#### Secuencia del cálculo

1. Obtiene las temperaturas exteriores de diseño de la configuración o, si faltan o valen cero, busca la ciudad en `climaDB` usando la clave en minúsculas. Si no encuentra temperatura, lanza un error.
2. Busca muro y ventana en `materialesDB`. Para muros calcula `U = 1 / (Rsi + Rmaterial + Rse)`. Para ventanas usa la resistencia del material; si no está disponible, deriva la resistencia de conductividad y espesor y, en último caso, emplea el factor de ventana predeterminado.
3. Calcula transmisión con `Q = área × U × ΔT`. La diferencia de temperatura es exterior menos interior en refrigeración e interior menos exterior en calefacción.
4. Suma ganancias solares por orientación con factores fijos (muros: N 35, S 150, E 180 y O 200 W/m²; ventanas: N 50, S 200, E 220 y O 250 W/m²), factores de sombreado y factores de ganancia. En calefacción resta la ganancia solar.
5. Añade cargas de personas según actividad, iluminación y equipos.
6. Calcula el caudal de infiltración. La ELA se estima como área de piso multiplicada por un coeficiente de 0.0004–0.0012 según shielding class; si se proporciona `ela` directamente al modelo, usa ese valor. La tasa combina efecto chimenea y viento.
7. Convierte el caudal volumétrico a flujo másico para estimar la carga sensible de infiltración (`ṁ × Cp × |ΔT|`, con `Cp = 1005 J/(kg·K)`). Calcula además la carga latente por diferencia de humedad absoluta; esta implementación solo la suma cuando la humedad absoluta exterior supera la interior.
8. Aplica el factor de seguridad, redondea hacia arriba y limita el resultado a cero o más. Convierte W a BTU/h con `1 W = 3.412 BTU/h` y a TR dividiendo BTU/h entre 12 000.

La respuesta de cada modo contiene `watts`, `btuH`, `TR`, `desglose` y `detalles`. El desglose separa transmisión, solar, cargas sensible/latente de personas, carga latente y sensible de infiltración, iluminación y equipos. `detalles` incluye U, ΔT, temperatura exterior y radiación recibida.

#### Consideraciones del modelo

- Aunque `radiacionSolar` se conserva en `detalles`, el cálculo solar actual no la usa: aplica los factores fijos por orientación descritos arriba.
- Las propiedades de vidrio como SHGC y VT se muestran en el selector, pero el motor no las usa actualmente para calcular la ganancia solar.
- `pais`, latitud y longitud sirven a la interfaz y la consulta climática; no forman parte de las ecuaciones del motor.
- Las funciones del motor reciben configuración en tiempo de ejecución. La validación detallada de rangos está en el formulario Zod, no en `calculateLoads()`.
- En caso de fallo de la consulta NASA POWER, el formulario muestra un aviso. El motor puede usar las temperaturas de `climaDB` si la ciudad coincide con una clave local; para otras ciudades puede no haber datos de reserva y el cálculo lanzará un error.

### Interfaz (`src/web/carga-termica-frontend`)

- `App.tsx` mantiene el resultado actual, presenta `InputForm` y carga `ResultsModal` de forma diferida. El cálculo ocurre en el navegador.
- `components/InputForm.tsx` define valores iniciales, conecta React Hook Form con Zod y sincroniza país, ciudad y datos climáticos. Las superficies se editan en modales.
- `components/SurfaceInputModal.tsx`, `SurfaceSummary.tsx` y `MaterialSelector.tsx` gestionan superficies por orientación, categorías y selección de materiales.
- `components/ResultsModal.tsx`, `ResultSummary.tsx` y `DesgloseChart.tsx` presentan los resultados y visualizaciones. `ResultsDisplay.tsx` contiene una vista alternativa de resultados; la ruta principal de `App` usa el modal.
- `components/ResultsSkeleton.tsx` se muestra mientras se carga el modal.
- `hooks/useLocationData.ts` carga países y ciudades desde el paquete de datos de ubicación. `hooks/useClimateData.ts` usa TanStack Query para consultar clima y almacenar en caché la respuesta.
- `hooks/useMaterials.ts` crea los grupos de materiales que consume el selector.
- `lib/nasaPowerApi.ts` solicita los parámetros diarios `T2M_MAX`, `T2M_MIN`, `ALLSKY_SFC_SW_DWN`, `RH2M`, `PS` y `WS10M`, y los transforma a los valores usados por el formulario.
- `schemas/form.ts` valida superficies, actividad, temperaturas, humedad, ubicación, materiales e infiltración antes de enviar el formulario.

La interfaz no ofrece un botón de exportación PDF sin acción asociada.

## API del motor

Ejemplo mínimo desde TypeScript:

```ts
import { calculateLoads } from './src/core/rtsEngine';
import type { BuildingConfig } from './src/core/interfaces';

const config: BuildingConfig = {
	nombreProyecto: 'Oficina',
	areaMurosNorte: 40,
	areaMurosSur: 40,
	areaMurosEste: 35,
	areaMurosOeste: 35,
	areaVentanasNorte: 8,
	areaVentanasSur: 10,
	areaVentanasEste: 6,
	areaVentanasOeste: 6,
	numPersonas: 10,
	tipoActividad: 'seatedVeryLight',
	potenciaLuces: 800,
	potenciaEquipos: 2000,
	temperaturaInterior: 24,
	materialMuro: 'ladrilloHueco',
	materialVentana: 'vidrio_doble_estandar',
	ciudad: 'madrid',
	pais: 'ES',
	latitud: 40.4,
	longitud: -3.7,
	humedadRelativaExterior: 50,
	presionAtmosferica: 101.325,
	humedadRelativaInterior: 50,
	alturaEdificio: 3,
	areaPiso: 100,
	shieldingClass: 3,
	velocidadViento: 3.5,
};

const resultado = calculateLoads(config);
console.log(resultado.cooling.watts, resultado.heating.watts);
```

Las temperaturas de diseño son opcionales en el tipo: si se omiten, el motor intenta obtenerlas de `climaDB` mediante `ciudad`. Los identificadores de materiales y ciudades deben existir en sus respectivos catálogos.

## Comandos

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Inicia Vite para el frontend. |
| `pnpm build` | Ejecuta el chequeo TypeScript del frontend y crea el build de producción. |
| `pnpm --dir src/web/carga-termica-frontend preview` | Sirve localmente el build generado. |
| `pnpm lint` | Ejecuta ESLint sobre el frontend. |
| `pnpm test:unit` | Ejecuta las pruebas unitarias con Vitest. |
| `pnpm vitest run src/core/__tests__/rtsEngine.test.ts` | Ejecuta la prueba del motor de cargas. |
| `pnpm report` | Genera informe batch para las primeras 20 ciudades de `climaDB`. |

Los scripts adicionales se pueden ejecutar desde la raíz con `pnpm exec tsx`:

```bash
pnpm exec tsx scripts/batch-city-tests.ts
pnpm exec tsx scripts/compare-infiltration.ts
pnpm exec tsx scripts/extended-batch-tests.ts
pnpm exec tsx scripts/test-calculations.ts
```

`pnpm report` escribe `scripts/output/report.json` y `scripts/output/report_summary.csv`. Estos son artefactos generados y pueden cambiar al volver a ejecutar el comando. Los otros scripts imprimen resultados o comparativas en la terminal.

## Pruebas

Las pruebas actuales están en `src/core/__tests__/` y cubren una salida básica de `calculateLoads()` y la plausibilidad del modelo de infiltración. No hay una suite de pruebas automatizadas específica para los componentes del frontend ni para la integración con NASA POWER.

## Tecnologías

- TypeScript y Node.js para el motor y scripts.
- React 19, Vite 8 y Tailwind CSS 4 para la interfaz.
- React Hook Form y Zod para captura y validación del formulario.
- TanStack React Query para las consultas climáticas.
- Recharts para gráficos.
- Vitest para pruebas unitarias.
