import { PARAMETROS } from "@/config/parametros";
import { horasDeJornada } from "@/domain/jornada";

describe("parametros y jornada", () => {
  test("PARAMETROS contiene los valores legales definidos", () => {
    expect(PARAMETROS).toEqual({
      anio: 2026,
      diasBaseAnio: 365,
      diasBaseMes: 30,
      vacacionesPorPeriodo: 15,
      vacacionesPorMes: 15 / 12,
      recargoHoraExtra: 1.5,
      igssLaboral: 0.0483,
      bonificacionIncentivo: 250,
      incluirVentajasEnIndemnizacion: true,
      periodoPruebaDias: 60,
      maxPeriodosVacaciones: 5,
      horasJornada: { diurna: 8, mixta: 7, nocturna: 6 },
    });
  });

  test("horasDeJornada devuelve 8, 7 y 6", () => {
    expect(horasDeJornada("diurna")).toBe(8);
    expect(horasDeJornada("mixta")).toBe(7);
    expect(horasDeJornada("nocturna")).toBe(6);
  });
});
