# Carga Térmica — Frontend

Este proyecto nació de una idea que se me ocurrió a raíz de mi antiguo trabajo en ingeniería mecánica. El objetivo es ayudar a los trabajadores del sector y a todo aquel que quiera automatizar el cálculo de las cargas térmicas de un local para el diseño de sistemas HVAC.

La aplicación permite ingresar las características de un edificio (áreas, materiales, ocupación, clima, etc.) y obtiene al instante la carga térmica total de refrigeración y calefacción usando el método RTS (Radiant Time Series) basado en estándares ASHRAE.

El motor de cálculo contempla:

- **Transmisión por muros y ventanas** — cálculo del coeficiente U en función de la resistencia térmica de los materiales y las resistencias superficiales (Rsi + Rse)
- **Ganancia solar** — por orientación (N, S, E, O) con factores de sombreado ajustables, diferenciados para verano e invierno
- **Cargas internas** — ganancia de calor por personas (según actividad ASHRAE), iluminación y equipos
- **Infiltración de aire** — modelo LBL (Lawrence Berkeley Lab) con clase de protección (shielding class 1–5), efecto chimenea y viento
- **Carga latente** — por diferencia de humedad absoluta entre exterior e interior (flujo másico × calor latente de vaporización)
- **Base de datos climática** — más de 40 ciudades con temperaturas de diseño de verano e invierno y radiación solar
- **Materiales de construcción** — catálogo propio + más de 200 materiales ASHRAE importados desde `materialsASHRAE.json`

## Primeros pasos

```bash
# Clonar el repositorio
git clone <https://github.com/RoberDev96/Carga-Termica>
cd carga-termica

# Instalar dependencias (workspace root + frontend)
pnpm install

# Iniciar el servidor de desarrollo
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Otros comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm test:unit` | Ejecutar tests unitarios del motor de cálculo |
| `pnpm report` | Generar informe HVAC batch para las primeras 20 ciudades |
| `pnpm build` | Compilar la aplicación para producción |
| `pnpm lint` | Ejecutar linter del frontend |

## Tecnologías

- React 19 + TypeScript 6
- Vite 8 + Tailwind CSS 4
- React Hook Form + Zod (validación de formularios)
- TanStack React Query (gestión de estado de servidor)
- Recharts (gráficos de resultados)
