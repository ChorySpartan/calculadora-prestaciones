import { calcularPrestaciones, type EntradaPrestaciones } from "@/domain/prestaciones";
import { normalizarDevengadoA6 } from "@/utils/adaptadorDevengado";

const INCLUIR_TODO: EntradaPrestaciones["incluir"] = {
  indemnizacion: true,
  bono14: true,
  aguinaldo: true,
  vacaciones: true,
  horasExtras: false,
};

function crearEntrada(
  devengado: number[],
  cambios: Partial<EntradaPrestaciones> = {},
): EntradaPrestaciones {
  return {
    fechaInicio: "2026-01-01",
    fechaFin: "2026-03-15",
    tipoTerminacion: "despido_injustificado",
    jornada: "diurna",
    devengado,
    salarioOrdinario: 4000,
    promedioVacaciones: null,
    periodosPendientes: 0,
    diasAnteriores: 0,
    diasGozadosEnCurso: 0,
    horasExtras: 0,
    forzarIndemnizacion: false,
    incluir: INCLUIR_TODO,
    ...cambios,
  };
}

describe("integración de prestaciones con N salarios (1 a 6)", () => {
  test.each([1, 2, 3, 4, 5, 6])(
    "calcula con %i salarios usando el promedio de los disponibles",
    (cantidad) => {
      const valores = Array.from(
        { length: cantidad },
        (_, indice) => 4000 + indice * 100,
      );
      const esperado =
        valores.reduce((acumulado, valor) => acumulado + valor, 0) /
        cantidad;

      const resultado = calcularPrestaciones(
        crearEntrada(normalizarDevengadoA6(valores)),
      );

      expect(resultado.indemnizacion.aplica).toBe(true);
      expect(resultado.indemnizacion.promedio).toBeCloseTo(esperado, 10);
      expect(resultado.total).toBeGreaterThan(0);
    },
  );

  test("menos de 60 días (1 mes y 20 días): indemnización bloqueada y prestaciones proporcionales", () => {
    const resultado = calcularPrestaciones(
      crearEntrada(normalizarDevengadoA6([3000]), {
        fechaInicio: "2026-07-01",
        fechaFin: "2026-08-20",
        salarioOrdinario: 3000,
      }),
    );

    expect(resultado.tiempo.anos).toBe(0);
    expect(resultado.tiempo.meses).toBe(1);
    expect(resultado.tiempo.dias).toBe(20);
    expect(resultado.tiempo.diasTotales).toBe(51);

    expect(resultado.indemnizacion.aplica).toBe(false);
    expect(resultado.indemnizacion.total).toBe(0);
    expect(resultado.bono14.total).toBe(419.18);
    expect(resultado.aguinaldo.total).toBe(419.18);
    expect(resultado.vacaciones.total).toBe(208.33);
    expect(resultado.total).toBe(1046.69);
  });

  test("más de 60 días y menos de 6 meses: indemnización proporcional con promedio de N salarios", () => {
    const resultado = calcularPrestaciones(
      crearEntrada(normalizarDevengadoA6([4000, 4200])),
    );

    expect(resultado.tiempo.diasTotales).toBe(74);
    expect(resultado.indemnizacion.aplica).toBe(true);
    expect(resultado.indemnizacion.promedio).toBe(4100);
    expect(resultado.indemnizacion.base).toBe(851.83);
    expect(resultado.indemnizacion.bono14).toBe(69.25);
    expect(resultado.indemnizacion.aguinaldo).toBe(69.25);
    expect(resultado.indemnizacion.total).toBe(990.33);
    expect(resultado.bono14.total).toBe(810.96);
    expect(resultado.aguinaldo.total).toBe(810.96);
    expect(resultado.vacaciones.total).toBe(427.08);
    expect(resultado.total).toBe(3039.33);
  });

  test("regresión: 6 salarios conservan el resultado exacto del caso base", () => {
    const entrada = crearEntrada(
      normalizarDevengadoA6([4000, 4000, 4000, 4000, 4000, 4000]),
      {
        fechaInicio: "2023-03-01",
        fechaFin: "2026-10-31",
        diasGozadosEnCurso: 3,
        horasExtras: 7,
        incluir: {
          indemnizacion: true,
          bono14: true,
          aguinaldo: true,
          vacaciones: true,
          horasExtras: true,
        },
      },
    );

    const resultado = calcularPrestaciones(entrada);

    expect(resultado.indemnizacion.promedio).toBe(4000);
    expect(resultado.indemnizacion.total).toBe(17111.11);
    expect(resultado.total).toBe(23238.62);
  });
});
