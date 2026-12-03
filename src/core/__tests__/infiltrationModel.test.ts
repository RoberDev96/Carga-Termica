import { describe, expect, it } from "vitest";
import { calcularInfiltracion } from "../infiltrationModel";

describe("calcularInfiltracion", () => {
  it("returns plausible values", () => {
    const res = calcularInfiltracion({
      velocidadViento: 3.5,
      deltaT: 10,
      alturaEdificio: 3,
      areaPiso: 100,
      shieldingClass: 3,
    });

    expect(res.flujoAire).toBeGreaterThan(0);
    expect(res.tasaInfiltracion).toBeGreaterThan(0);
    expect(res.ela).toBeGreaterThan(0);
  });
});
