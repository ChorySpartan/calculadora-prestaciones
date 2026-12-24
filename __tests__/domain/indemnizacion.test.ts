import { calcularIndemnizacion, ErrorDatosIndemnizacion } from "@/domain/indemnizacion";
import { PARAMETROS } from "@/config/parametros";

describe("indemnizacion", () => {
  test("salario fijo 4000, 3 años y 8 meses", () => {
    const r = calcularIndemnizacion({
      devengado: [4000, 4000, 4000, 4000, 4000, 4000],
      salarioOrdinario: 4000,
      tiempo: 3 + 8 / 12,
      aplica: true,
    });
    expect(r.base).toBe(14666.67);
    expect(r.bono14).toBe(1222.22);
    expect(r.aguinaldo).toBe(1222.22);
    expect(r.total).toBe(17111.11);
  });

  test("salario fijo 4000, 1 año exacto", () => {
    const r = calcularIndemnizacion({
      devengado: [4000, 4000, 4000, 4000, 4000, 4000],
      salarioOrdinario: 4000,
      tiempo: 1,
      aplica: true,
    });
    expect(r.base).toBe(4000);
    expect(r.bono14).toBe(333.33);
    expect(r.aguinaldo).toBe(333.34);
    expect(r.total).toBe(4666.67);
  });

  test("con comisiones (promedio 5000 y ordinario 5000), 3 años y 8 meses", () => {
    const r = calcularIndemnizacion({
      devengado: [5000, 5000, 5000, 5000, 5000, 5000],
      salarioOrdinario: 5000,
      tiempo: 3 + 8 / 12,
      aplica: true,
    });
    expect(r.total).toBe(21388.89);
  });

  test("con horas extras habituales (promedio 4300 y ordinario 4000)", () => {
    const r = calcularIndemnizacion({
      devengado: [4300, 4300, 4300, 4300, 4300, 4300],
      salarioOrdinario: 4000,
      tiempo: 3 + 8 / 12,
      aplica: true,
    });
    expect(r.total).toBe(18211.11);
  });

  test("salario 6000, 5 años y 3 meses", () => {
    const r = calcularIndemnizacion({
      devengado: [6000, 6000, 6000, 6000, 6000, 6000],
      salarioOrdinario: 6000,
      tiempo: 5 + 3 / 12,
      aplica: true,
    });
    expect(r.total).toBe(36750);
  });

  test("aplica false devuelve todo en 0", () => {
    const r = calcularIndemnizacion({
      devengado: [4000, 4000, 4000, 4000, 4000, 4000],
      salarioOrdinario: 4000,
      tiempo: 3 + 8 / 12,
      aplica: false,
    });
    expect(r).toEqual({ promedio: 0, base: 0, bono14: 0, aguinaldo: 0, total: 0 });
  });

  test("incluirVentajasEnIndemnizacion false: alícuotas en 0", () => {
    const original = PARAMETROS.incluirVentajasEnIndemnizacion;
    (PARAMETROS as { incluirVentajasEnIndemnizacion: boolean }).incluirVentajasEnIndemnizacion = false;
    try {
      const r = calcularIndemnizacion({
        devengado: [4000, 4000, 4000, 4000, 4000, 4000],
        salarioOrdinario: 4000,
        tiempo: 1,
        aplica: true,
      });
      expect(r.bono14).toBe(0);
      expect(r.aguinaldo).toBe(0);
      expect(r.total).toBe(4000);
      expect(r.base).toBe(4000);
    } finally {
      (PARAMETROS as { incluirVentajasEnIndemnizacion: boolean }).incluirVentajasEnIndemnizacion = original;
    }
  });

  test("valida devengado de 6 meses", () => {
    expect(() =>
      calcularIndemnizacion({
        devengado: [4000, 4000, 4000],
        salarioOrdinario: 4000,
        tiempo: 1,
        aplica: true,
      }),
    ).toThrow(ErrorDatosIndemnizacion);
  });
});
