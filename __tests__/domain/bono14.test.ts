import { calcularBono14, ErrorDatosBono14 } from "@/domain/bono14";
import { ErrorRangoFechas } from "@/domain/fechas";

describe("bono14", () => {
  test("1 año completo (fin 2026-06-30, salario 4200): 4200.00", () => {
    const r = calcularBono14({
      salarioOrdinario: 4200,
      inicio: "2020-01-01",
      fin: "2026-06-30",
    });
    expect(r.total).toBe(4200);
  });

  test("despido 2026-08-01 con salario 4000: 32 días, 350.68", () => {
    const r = calcularBono14({
      salarioOrdinario: 4000,
      inicio: "2020-01-01",
      fin: "2026-08-01",
    });
    expect(r.dias).toBe(32);
    expect(r.total).toBe(350.68);
  });

  test("ingreso 2026-07-15 y fin 2026-09-15, salario 3000: 517.81", () => {
    const r = calcularBono14({
      salarioOrdinario: 3000,
      inicio: "2026-07-15",
      fin: "2026-09-15",
    });
    expect(r.total).toBe(517.81);
  });

  test("fin 2026-10-31, ingreso anterior, salario 4000: 1347.95", () => {
    const r = calcularBono14({
      salarioOrdinario: 4000,
      inicio: "2020-01-01",
      fin: "2026-10-31",
    });
    expect(r.total).toBe(1347.95);
  });

  test("período de 366 días: se limita a 365", () => {
    const r = calcularBono14({
      salarioOrdinario: 5000,
      inicio: "2023-07-01",
      fin: "2024-06-30",
    });
    expect(r.dias).toBe(366);
    expect(r.diasEfectivos).toBe(365);
    expect(r.total).toBe(5000);
  });

  test("rango inválido (fin < inicio): lanza error tipado", () => {
    expect(() =>
      calcularBono14({
        salarioOrdinario: 4000,
        inicio: "2026-10-31",
        fin: "2026-01-01",
      }),
    ).toThrow(ErrorRangoFechas);
  });

  test("salario inválido lanza error tipado", () => {
    expect(() =>
      calcularBono14({ salarioOrdinario: -1, inicio: "2026-01-01", fin: "2026-06-30" }),
    ).toThrow(ErrorDatosBono14);
  });
});
