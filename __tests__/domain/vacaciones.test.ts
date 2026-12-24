import { calcularVacaciones, ErrorDatosVacaciones } from "@/domain/vacaciones";

describe("vacaciones", () => {
  test("8 meses, 0 días, 0 gozados, promedio 4000: 10 días, 1333.33", () => {
    const r = calcularVacaciones({
      meses: 8,
      dias: 0,
      periodosPendientes: 0,
      diasAnteriores: 0,
      diasGozadosEnCurso: 0,
      promedio: 4000,
      anosCompletos: 1,
    });
    expect(r.totalDias).toBe(10);
    expect(r.total).toBe(1333.33);
    expect(r.generadosEnCurso).toBe(10);
    expect(r.pendientesEnCurso).toBe(10);
  });

  test("igual con 3 gozados: 7 días, 933.33", () => {
    const r = calcularVacaciones({
      meses: 8,
      dias: 0,
      periodosPendientes: 0,
      diasAnteriores: 0,
      diasGozadosEnCurso: 3,
      promedio: 4000,
      anosCompletos: 1,
    });
    expect(r.totalDias).toBe(7);
    expect(r.total).toBe(933.33);
  });

  test("6 años, 7 meses y 20 días, 2 períodos, 7 días anteriores, 0 gozados, promedio 4000: 6211.11", () => {
    const r = calcularVacaciones({
      meses: 7,
      dias: 20,
      periodosPendientes: 2,
      diasAnteriores: 7,
      diasGozadosEnCurso: 0,
      promedio: 4000,
      anosCompletos: 6,
    });
    expect(r.total).toBe(6211.11);
  });

  test("2 años, 2 meses y 22 días, 3 días anteriores, 6 gozados, promedio 4500: 450.00 y aviso", () => {
    const r = calcularVacaciones({
      meses: 2,
      dias: 22,
      periodosPendientes: 0,
      diasAnteriores: 3,
      diasGozadosEnCurso: 6,
      promedio: 4500,
      anosCompletos: 2,
    });
    expect(r.generadosEnCurso).toBeCloseTo(3.4166666667, 5);
    expect(r.pendientesEnCurso).toBe(0);
    expect(r.total).toBe(450);
    expect(r.aviso).toContain("quedan en 0");
  });

  test("15 días con promedio 4500: 2250.00; 19 días con 4000: 2533.33", () => {
    const r1 = calcularVacaciones({
      meses: 0,
      dias: 0,
      periodosPendientes: 1,
      diasAnteriores: 0,
      diasGozadosEnCurso: 0,
      promedio: 4500,
      anosCompletos: 1,
    });
    expect(r1.totalDias).toBe(15);
    expect(r1.total).toBe(2250);

    const r2 = calcularVacaciones({
      meses: 0,
      dias: 0,
      periodosPendientes: 0,
      diasAnteriores: 19,
      diasGozadosEnCurso: 0,
      promedio: 4000,
      anosCompletos: 2,
    });
    expect(r2.totalDias).toBe(19);
    expect(r2.total).toBe(2533.33);
  });

  test("periodosPendientes > min(5, anosCompletos): lanza error tipado", () => {
    expect(() =>
      calcularVacaciones({
        meses: 0,
        dias: 0,
        periodosPendientes: 3,
        diasAnteriores: 0,
        diasGozadosEnCurso: 0,
        promedio: 4000,
        anosCompletos: 2,
      }),
    ).toThrow(ErrorDatosVacaciones);

    expect(() =>
      calcularVacaciones({
        meses: 0,
        dias: 0,
        periodosPendientes: 6,
        diasAnteriores: 0,
        diasGozadosEnCurso: 0,
        promedio: 4000,
        anosCompletos: 10,
      }),
    ).toThrow(ErrorDatosVacaciones);
  });
});
