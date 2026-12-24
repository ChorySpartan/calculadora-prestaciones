import { PARAMETROS } from "@/config/parametros";
import {
  aplicaAguinaldo,
  aplicaBono14,
  aplicaIndemnizacion,
  aplicaPrestacionesComunes,
  aplicaVacaciones,
  reglaIndemnizacion,
} from "@/domain/reglasTerminacion";
import type { TipoTerminacion } from "@/domain/tipos";

const TODOS: TipoTerminacion[] = [
  "despido_injustificado",
  "despido_indirecto",
  "despido_justificado",
  "renuncia_voluntaria",
  "mutuo_consentimiento",
  "causas_externas",
];

describe("reglasTerminacion", () => {
  test("reglaIndemnizacion reproduce la tabla de Parametros", () => {
    expect(reglaIndemnizacion("despido_injustificado").regla).toBe("si");
    expect(reglaIndemnizacion("despido_indirecto").regla).toBe("si");
    expect(reglaIndemnizacion("despido_justificado").regla).toBe("no");
    expect(reglaIndemnizacion("renuncia_voluntaria").regla).toBe("no");
    expect(reglaIndemnizacion("mutuo_consentimiento").regla).toBe("criterio");
    expect(reglaIndemnizacion("causas_externas").regla).toBe("criterio");
  });

  test("tipos con indemnización sí aplican si cumplen período de prueba", () => {
    const dias = PARAMETROS.periodoPruebaDias;
    expect(aplicaIndemnizacion("despido_injustificado", dias).aplica).toBe(true);
    expect(aplicaIndemnizacion("despido_indirecto", dias).aplica).toBe(true);
  });

  test("tipos con indemnización no nunca aplican", () => {
    const dias = 365;
    expect(aplicaIndemnizacion("despido_justificado", dias).aplica).toBe(false);
    expect(aplicaIndemnizacion("renuncia_voluntaria", dias).aplica).toBe(false);
  });

  test("tipos criterio solo aplican si se fuerza", () => {
    const dias = 365;
    expect(aplicaIndemnizacion("mutuo_consentimiento", dias, false).aplica).toBe(
      false,
    );
    expect(aplicaIndemnizacion("mutuo_consentimiento", dias, true).aplica).toBe(
      true,
    );
    expect(aplicaIndemnizacion("causas_externas", dias, false).aplica).toBe(false);
    expect(aplicaIndemnizacion("causas_externas", dias, true).aplica).toBe(true);
  });

  test("período de prueba bloquea indemnización en todos los tipos", () => {
    const dias = PARAMETROS.periodoPruebaDias - 1;
    for (const tipo of TODOS) {
      const forzado = aplicaIndemnizacion(tipo, dias, true);
      expect(forzado.aplica).toBe(false);
      expect(forzado.motivo).toMatch(/período de prueba/i);
      expect(forzado.motivo).toContain(String(PARAMETROS.periodoPruebaDias));
    }
  });

  test("bono 14, aguinaldo y vacaciones aplican en todos los tipos", () => {
    for (const tipo of TODOS) {
      expect(aplicaBono14(tipo)).toBe(true);
      expect(aplicaAguinaldo(tipo)).toBe(true);
      expect(aplicaVacaciones(tipo)).toBe(true);
      expect(aplicaPrestacionesComunes(tipo)).toEqual({
        bono14: true,
        aguinaldo: true,
        vacaciones: true,
      });
    }
  });

  test("motivos son claros y no vacíos", () => {
    for (const tipo of TODOS) {
      const r = reglaIndemnizacion(tipo);
      expect(r.motivo.length).toBeGreaterThan(10);
      const a = aplicaIndemnizacion(tipo, 365, false);
      expect(a.motivo.length).toBeGreaterThan(10);
    }
  });
});
