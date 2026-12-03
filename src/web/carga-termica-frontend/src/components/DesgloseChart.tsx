import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { useState } from "react";

interface DesgloseData {
  transmision: number;
  solar: number;
  personas: number;
  luces: number;
  equipos: number;
  infiltracion: number;
  factorSeguridad: number;
}

interface DesgloseChartProps {
  data: DesgloseData;
  title: string;
  type: "cooling" | "heating";
  unidad: "W" | "BTU/h";
}

interface TooltipPayload {
  value?: number;
  payload?: {
    signedValue?: number;
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: string;
  unidad: "W" | "BTU/h";
  absTotal: number;
}

// Colores categóricos para cada serie; se conservan diferenciados en ambos temas.
const COLORS = {
  transmision: "var(--color-chart-1)",
  solar: "var(--color-chart-2)",
  personas: "var(--color-chart-3)",
  luces: "var(--color-chart-4)",
  equipos: "var(--color-chart-5)",
  infiltracion: "var(--color-chart-6)",
  factorSeguridad: "var(--color-chart-7)",
};

// Orden de las barras (de mayor a menor en el gráfico)
const ORDER = [
  "transmision",
  "solar",
  "personas",
  "luces",
  "equipos",
  "infiltracion",
  "factorSeguridad",
];

const LABELS: Record<string, string> = {
  transmision: "Transmisión",
  solar: "Solar",
  personas: "Personas",
  luces: "Iluminación",
  equipos: "Equipos",
  infiltracion: "Infiltración",
  factorSeguridad: "Factor seguridad",
};

const formatChartValue = (value: number, unidad: "W" | "BTU/h") => {
  if (unidad === "BTU/h") {
    return `${Math.round(value * 3.412).toLocaleString()} BTU/h`;
  }
  return `${value.toLocaleString()} W`;
};

function ChartTooltip({
  active,
  payload,
  label,
  unidad,
  absTotal,
}: ChartTooltipProps) {
  if (active && payload && payload.length) {
    const signedValue =
      payload[0].payload?.signedValue ?? payload[0].value ?? 0;
    const magnitude = Math.abs(signedValue);
    const percentage =
      absTotal > 0 ? ((magnitude / absTotal) * 100).toFixed(1) : 0;
    return (
      <div className="rounded-lg border border-border-subtle bg-surface-0 p-3 text-sm shadow-lg">
        <p className="font-semibold text-text-primary">{label}</p>
        <p
          className={`font-mono tabular-nums ${signedValue < 0 ? "text-success" : "text-text-muted"}`}
        >
          {formatChartValue(signedValue, unidad)}
        </p>
        <p className="text-xs tabular-nums text-text-muted">
          {percentage}% de la magnitud
        </p>
      </div>
    );
  }
  return null;
}

export function DesgloseChart({
  data,
  title,
  type,
  unidad,
}: DesgloseChartProps) {
  const [chartType, setChartType] = useState<"bar" | "pie">("bar");
  const chartLabels: Record<string, string> = {
    ...LABELS,
    solar: type === "heating" ? "Solar (reduce)" : "Solar",
  };

  // Transformar datos para el gráfico de barras
  const barData = Object.entries(data)
    .filter(([key, value]) => value !== 0 && key in LABELS)
    .map(([key, value]) => ({
      name: chartLabels[key] || key,
      value: value,
      key: key,
      color: COLORS[key as keyof typeof COLORS] || "var(--color-chart-7)",
    }))
    .sort((a, b) => {
      // Ordenar según ORDER
      const indexA = ORDER.indexOf(a.key);
      const indexB = ORDER.indexOf(b.key);
      // Si no está en ORDER, poner al final
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });

  // Transformar datos para el gráfico de torta
  const pieData = barData.map((item) => ({
    name: item.name,
    value: Math.abs(item.value),
    signedValue: item.value,
    color: item.color,
  }));

  const total = barData.reduce((sum, item) => sum + item.value, 0);
  const absTotal = barData.reduce((sum, item) => sum + Math.abs(item.value), 0);

  if (barData.length === 0) {
    return (
      <section
        className="rounded-xl border border-border-subtle bg-surface-0 p-6 text-sm text-text-muted"
        aria-live="polite"
      >
        <h3 className="font-semibold text-text-primary">{title}</h3>
        <p className="mt-2">No hay datos para mostrar.</p>
      </section>
    );
  }

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-0 p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-text-primary">{title}</h3>
          <p className="text-sm text-text-muted">
            Total:{" "}
            <span className="font-mono font-bold tabular-nums text-text-primary">
              {formatChartValue(total, unidad)}
            </span>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChartType("bar")}
            className={`no-print min-h-10 rounded-lg px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:opacity-50 ${
              chartType === "bar"
                ? "bg-interactive text-text-primary font-medium"
                : "text-text-muted hover:bg-surface-1"
            }`}
          >
            📊 Barras
          </button>
          <button
            onClick={() => setChartType("pie")}
            className={`no-print min-h-10 rounded-lg px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus active:bg-interactive disabled:cursor-not-allowed disabled:opacity-50 ${
              chartType === "pie"
                ? "bg-interactive text-text-primary font-medium"
                : "text-text-muted hover:bg-surface-1"
            }`}
          >
            🥧 Torta
          </button>
        </div>
      </div>

      {/* Gráfico */}
      <ResponsiveContainer width="100%" height={320}>
        {chartType === "bar" ? (
          <BarChart
            data={barData}
            layout="vertical"
            margin={{ top: 10, right: 20, left: 80, bottom: 10 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border-subtle)"
              horizontal={false}
            />
            <XAxis
              type="number"
              tickFormatter={(value) => `${value.toLocaleString()}`}
              tick={
                <text
                  fontSize={11}
                  fill="var(--color-text-muted)"
                  fontFamily="var(--font-mono)"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                />
              }
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 12, fill: "var(--color-text-primary)" }}
              width={120}
            />
            <Tooltip
              content={<ChartTooltip unidad={unidad} absTotal={absTotal} />}
            />
            <Bar
              dataKey="value"
              radius={[0, 4, 4, 0]}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {barData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        ) : (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              animationDuration={800}
              animationEasing="ease-out"
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="var(--color-surface-0)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip
              content={<ChartTooltip unidad={unidad} absTotal={absTotal} />}
            />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ fontSize: "12px", paddingLeft: "10px" }}
            />
          </PieChart>
        )}
      </ResponsiveContainer>

      {/* Resumen de porcentajes en vista de barras */}
      {chartType === "bar" && (
        <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-text-muted">
          {barData.map((item) => {
            const percentage =
              absTotal > 0
                ? ((Math.abs(item.value) / absTotal) * 100).toFixed(1)
                : 0;
            return (
              <div key={item.key} className="flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="tabular-nums">
                  <span className="font-mono">{percentage}%</span> {item.name}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
