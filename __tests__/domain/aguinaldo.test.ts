import { calcularAguinaldo, ErrorDatosAguinaldo } from "@/domain/aguinaldo";
import { ErrorRangoFechas } from "@/domain/fechas";

describe("aguinaldo", () => {
  test("fin 2026-10-31 con salario 4000: 3671.23", () => {
    const r = calcularAguinaldo({
      salarioOrdinario: 4000,
      inicio: "2020-01-01",
      fin: "2026-10-31",
    });
    expect(r.total).toBe(3671.23);
  });

  test("fin 2026-12-15, ingreso 2025-02-10, salario 4000: 164.38", () => {
    const r = calcularAguinaldo({
      salarioOrdinario: 4000,
      inicio: "2025-02-10",
      fin: "2026-12-15",
    });
    expect(r.total).toBe(164.38);
  });

  test("fin 2026-12-01, salario 4200: 11.51", () => {
    const r = calcularAguinaldo({
      salarioOrdinario: 4200,
      inicio: "2020-01-01",
      fin: "2026-12-01",
    });
    expect(r.total).toBe(11.51);
  });

  test("1 año completo (fin 2026-11-30): salario completo", () => {
    const r = calcularAguinaldo({
      salarioOrdinario: 4500,
      inicio: "2020-01-01",
      fin: "2026-11-30",
    });
    expect(r.total).toBe(4500);
  });

  test("período de 366 días: se limita a 365", () => {
    const r = calcularAguinaldo({
      salarioOrdinario: 5000,
      inicio: "2023-12-01",
      fin: "2024-11-30",
    });
    expect(r.dias).toBe(366);
    expect(r.diasEfectivos).toBe(365);
    expect(r.total).toBe(5000);
  });

  test("rango inválido y salario inválido: errores tipados", () => {
    expect(() =>
      calcularAguinaldo({
        salarioOrdinario: 4000,
        inicio: "2026-12-15",
        fin: "2026-01-01",
      }),
    ).toThrow(ErrorRangoFechas);
    expect(() =>
      calcularAguinaldo({
        salarioOrdinario: -1,
        inicio: "2026-01-01",
        fin: "2026-11-30",
      }),
    ).toThrow(ErrorDatosAguinaldo);
  });
});
