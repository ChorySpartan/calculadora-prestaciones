import casosFixture from "../fixtures/casos.json";
import { calcularPrestaciones, type EntradaPrestaciones } from "@/domain/prestaciones";

interface CasoFixture {
  id: string;
  descripcion: string;
  entrada: EntradaPrestaciones;
  esperado: {
    indemnizacionBase: number;
    indemnizacionBono14: number;
    indemnizacionAguinaldo: number;
    indemnizacionTotal: number;
    bono14: number;
    aguinaldo: number;
    vacacionesTotal: number;
    horasExtras: number;
    total: number;
    totalFuenteExterna: number | null;
  };
}

const fixture = casosFixture as { tolerancia: number; casos: CasoFixture[] };

describe("casos hoja Casos (CALCULADORA_REVISION.xlsx)", () => {
  test.each(fixture.casos.map((c) => [c.id, c.descripcion, c] as const))(
    "%s %s",
    (_id, _desc, caso) => {
      const r = calcularPrestaciones(caso.entrada);
      const tol = fixture.tolerancia;
      const esperadoTotal = caso.esperado.totalFuenteExterna ?? caso.esperado.total;

      expect(r.indemnizacion.base).toBeCloseTo(caso.esperado.indemnizacionBase, 2);
      expect(r.indemnizacion.bono14).toBeCloseTo(caso.esperado.indemnizacionBono14, 2);
      expect(r.indemnizacion.aguinaldo).toBeCloseTo(caso.esperado.indemnizacionAguinaldo, 2);
      expect(r.indemnizacion.total).toBeCloseTo(caso.esperado.indemnizacionTotal, 2);
      expect(r.bono14.total).toBeCloseTo(caso.esperado.bono14, 2);
      expect(r.aguinaldo.total).toBeCloseTo(caso.esperado.aguinaldo, 2);
      expect(r.vacaciones.total).toBeCloseTo(caso.esperado.vacacionesTotal, 2);
      expect(r.horasExtras.total).toBeCloseTo(caso.esperado.horasExtras, 2);

      expect(Math.abs(r.total - esperadoTotal)).toBeLessThanOrEqual(tol);
    },
  );

  test("ejemplo hoja Calculadora: total 23238.62", () => {
    const r = calcularPrestaciones({
      fechaInicio: "2023-03-01",
      fechaFin: "2026-10-31",
      tipoTerminacion: "despido_injustificado",
      jornada: "diurna",
      devengado: [4000, 4000, 4000, 4000, 4000, 4000],
      salarioOrdinario: 4000,
      promedioVacaciones: null,
      periodosPendientes: 0,
      diasAnteriores: 0,
      diasGozadosEnCurso: 3,
      horasExtras: 7,
      forzarIndemnizacion: false,
      incluir: {
        indemnizacion: true,
        bono14: true,
        aguinaldo: true,
        vacaciones: true,
        horasExtras: true,
      },
    });
    expect(r.total).toBe(23238.62);
  });

  test("concepto no incluido devuelve 0 y total suma conceptos redondeados", () => {
    const r = calcularPrestaciones({
      fechaInicio: "2023-03-01",
      fechaFin: "2026-10-31",
      tipoTerminacion: "despido_injustificado",
      jornada: "diurna",
      devengado: [4000, 4000, 4000, 4000, 4000, 4000],
      salarioOrdinario: 4000,
      promedioVacaciones: null,
      periodosPendientes: 0,
      diasAnteriores: 0,
      diasGozadosEnCurso: 0,
      horasExtras: 7,
      forzarIndemnizacion: false,
      incluir: {
        indemnizacion: false,
        bono14: true,
        aguinaldo: false,
        vacaciones: true,
        horasExtras: false,
      },
    });
    expect(r.indemnizacion.total).toBe(0);
    expect(r.aguinaldo.total).toBe(0);
    expect(r.horasExtras.total).toBe(0);
    expect(r.total).toBeCloseTo(r.bono14.total + r.vacaciones.total, 2);
  });
});
