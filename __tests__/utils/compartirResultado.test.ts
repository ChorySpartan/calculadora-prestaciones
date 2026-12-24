import { Share } from "react-native";

import { compartirTexto } from "@/utils/compartir";
import {
  construirTextoCompartirApp,
  construirTextoCompartirHorasExtras,
  construirTextoCompartirPrestaciones,
  construirTextoCompartirSalarioLiquido,
} from "@/utils/compartirResultado";
import { formatoMoneda } from "@/utils/formatoMoneda";
import type { EntradaPrestaciones } from "@/domain/prestaciones";
import { calcularPrestaciones } from "@/domain/prestaciones";

describe("formato de texto para compartir", () => {
  test("resumen de prestaciones incluye desglose, total y aviso legal", () => {
    const entrada: EntradaPrestaciones = {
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
      horasExtras: 0,
      forzarIndemnizacion: false,
      incluir: {
        indemnizacion: true,
        bono14: true,
        aguinaldo: true,
        vacaciones: true,
        horasExtras: false,
      },
    };
    const resultado = calcularPrestaciones(entrada);
    const texto = construirTextoCompartirPrestaciones(entrada, resultado);

    expect(texto).toContain("Prestaciones · Guatemala");
    expect(texto).toContain("01/03/2023 – 31/10/2026");
    expect(texto).toContain("Terminación: Despido injustificado");
    expect(texto).toContain("Jornada: Diurna");
    expect(texto).toContain(
      `Promedio de 6 salarios: ${formatoMoneda(resultado.indemnizacion.promedio)}`,
    );
    expect(texto).toContain(
      `Base por tiempo: ${formatoMoneda(resultado.indemnizacion.base)}`,
    );
    expect(texto).toContain(
      `Alícuota de bono 14: ${formatoMoneda(resultado.indemnizacion.bono14)}`,
    );
    expect(texto).toContain(
      `Alícuota de aguinaldo: ${formatoMoneda(resultado.indemnizacion.aguinaldo)}`,
    );
    expect(texto).toContain(`Total a Recibir: ${formatoMoneda(resultado.total)}`);
    expect(texto).toContain(
      "Cálculo de referencia, no constituye asesoría legal.",
    );
  });

  test("resumen de salario líquido y horas extras usan el formato Q. 12,345.60", () => {
    const salario = construirTextoCompartirSalarioLiquido({
      bruto: 4000,
      igss: 193.2,
      bonificacion: 250,
      liquido: 4056.8,
    });
    expect(salario).toContain("Salario Líquido · Guatemala");
    expect(salario).toContain("Salario bruto: Q. 4,000.00");
    expect(salario).toContain("Deducción IGSS: Q. 193.20");
    expect(salario).toContain("Bonificación Incentivo: Q. 250.00");
    expect(salario).toContain("Total de salario líquido: Q. 4,056.80");

    const horas = construirTextoCompartirHorasExtras({
      salarioOrdinario: 4000,
      horas: 7,
      jornada: "diurna",
      resultado: {
        horasJornada: 8,
        valorHoraOrdinaria: 16.666666,
        valorHoraExtra: 25,
        total: 175,
      },
    });
    expect(horas).toContain("Horas Extras · Guatemala");
    expect(horas).toContain("Jornada: Diurna (8 h)");
    expect(horas).toContain("Valor por hora extra: Q. 25.00");
    expect(horas).toContain("Total de Horas Extras: Q. 175.00");
  });

  test("texto genérico de la app conserva el aviso legal", () => {
    const texto = construirTextoCompartirApp();
    expect(texto).toContain("Calculadora de Prestaciones · Guatemala");
    expect(texto).toContain(
      "Cálculo de referencia, no constituye asesoría legal.",
    );
  });
});

describe("compartirTexto", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("devuelve compartido cuando el sistema comparte", async () => {
    jest
      .spyOn(Share, "share")
      .mockResolvedValue({ action: Share.sharedAction } as never);
    await expect(compartirTexto("Hola", "Título")).resolves.toBe("compartido");
  });

  test("devuelve cancelado cuando el usuario cierra el menú", async () => {
    jest
      .spyOn(Share, "share")
      .mockResolvedValue({ action: Share.dismissedAction } as never);
    await expect(compartirTexto("Hola")).resolves.toBe("cancelado");
  });

  test("devuelve error sin lanzar cuando el sistema falla", async () => {
    jest
      .spyOn(Share, "share")
      .mockRejectedValue(new Error("Sin aplicación disponible"));
    await expect(compartirTexto("Hola")).resolves.toBe("error");
  });
});
