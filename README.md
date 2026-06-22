# Carga Térmica

Pequeña nota del cambio:

- Se corrigió el cálculo de carga sensible por infiltración para usar flujo másico (m_dot * Cp * ΔT).
- Se corrigió la transmisión por ventanas para usar `UValorVentanas` en lugar de un factor heurístico.
- Se añadieron scripts para generar informes y pruebas.

Cómo ejecutar el informe:

```bash
pnpm install
pnpm report
```

Cómo ejecutar tests unitarios:

```bash
pnpm test:unit
```
