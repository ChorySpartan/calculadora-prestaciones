import {
  anosMesesDias,
  diasInclusivos,
  ErrorRangoFechas,
  inicioPeriodoAguinaldo,
  inicioPeriodoBono,
  periodoEnCurso,
  tiempoServido,
} from "@/domain/fechas";

describe("fechas", () => {
  test("2023-03-01 a 2026-10-31 = 3 años, 8 meses, 0 días", () => {
    expect(anosMesesDias("2023-03-01", "2026-10-31")).toEqual({
      anos: 3,
      meses: 8,
      dias: 0,
    });
  });

  test("2022-05-16 a 2026-09-30 = 4 años, 4 meses, 15 días", () => {
    expect(anosMesesDias("2022-05-16", "2026-09-30")).toEqual({
      anos: 4,
      meses: 4,
      dias: 15,
    });
  });

  test("2025-02-10 a 2026-12-15 = 1 año, 10 meses, 6 días", () => {
    expect(anosMesesDias("2025-02-10", "2026-12-15")).toEqual({
      anos: 1,
      meses: 10,
      dias: 6,
    });
  });

  test("2022-01-10 a 2026-06-30 = 4 años, 5 meses, 21 días", () => {
    expect(anosMesesDias("2022-01-10", "2026-06-30")).toEqual({
      anos: 4,
      meses: 5,
      dias: 21,
    });
  });

  test("2020-04-01 a 2026-11-20 = 6 años, 7 meses, 20 días", () => {
    expect(anosMesesDias("2020-04-01", "2026-11-20")).toEqual({
      anos: 6,
      meses: 7,
      dias: 20,
    });
  });

  test("años bisiestos, cambio de año y fin de mes (ingreso 31)", () => {
    expect(anosMesesDias("2024-02-29", "2025-02-27")).toEqual({
      anos: 0,
      meses: 11,
      dias: 30,
    });
    expect(anosMesesDias("2023-12-31", "2024-12-30")).toEqual({
      anos: 1,
      meses: 0,
      dias: 0,
    });
    expect(anosMesesDias("2024-01-31", "2024-02-28")).toEqual({
      anos: 0,
      meses: 0,
      dias: 29,
    });
  });

  test("inicio de período bono 14", () => {
    expect(inicioPeriodoBono("2026-06-30")).toBe("2025-07-01");
    expect(inicioPeriodoBono("2026-07-01")).toBe("2026-07-01");
  });

  test("inicio de período aguinaldo", () => {
    expect(inicioPeriodoAguinaldo("2026-11-30")).toBe("2025-12-01");
    expect(inicioPeriodoAguinaldo("2026-12-01")).toBe("2026-12-01");
  });

  test("diasInclusivos es inclusivo", () => {
    expect(diasInclusivos("2026-07-01", "2026-07-01")).toBe(1);
    expect(diasInclusivos("2026-07-01", "2026-08-01")).toBe(32);
  });

  test("tiempoServido usa años + meses/12 + días/365", () => {
    expect(tiempoServido("2023-03-01", "2026-10-31")).toBeCloseTo(
      3 + 8 / 12 + 0 / 365,
      10,
    );
  });

  test("periodoEnCurso devuelve meses y días del período posterior al último aniversario", () => {
    expect(periodoEnCurso("2023-03-01", "2026-10-31")).toEqual({
      meses: 8,
      dias: 0,
    });
  });

  test("error tipado si fin < inicio", () => {
    expect(() => anosMesesDias("2026-10-31", "2023-03-01")).toThrow(
      ErrorRangoFechas,
    );
    try {
      anosMesesDias("2026-10-31", "2023-03-01");
    } catch (e) {
      const err = e as ErrorRangoFechas;
      expect(err.name).toBe("ErrorRangoFechas");
      expect(err.inicio).toBe("2026-10-31");
      expect(err.fin).toBe("2023-03-01");
    }
  });
});
