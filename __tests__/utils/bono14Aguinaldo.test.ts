import { calcularAcumuladoBono14Aguinaldo } from "@/utils/bono14Aguinaldo";
import { formatoMoneda } from "@/utils/formatoMoneda";

describe("acumulado de Bono 14 y Aguinaldo", () => {
  test("calcula ambos conceptos proporcionales y su total con formato Q.", () => {
    const resultado = calcularAcumuladoBono14Aguinaldo({
      fechaInicio: "2026-07-15",
      fechaCorte: "2026-09-15",
      salarioOrdinario: 3000,
      ultimos6Salarios: [3000, 3000, 3000, 3000, 3000, 3000],
    });

    expect(resultado.bono14.dias).toBe(63);
    expect(resultado.bono14.monto).toBe(517.81);
    expect(resultado.bono14.montoFormateado).toBe("Q. 517.81");
    expect(resultado.aguinaldo.dias).toBe(63);
    expect(resultado.aguinaldo.monto).toBe(517.81);
    expect(resultado.aguinaldo.montoFormateado).toBe("Q. 517.81");
    expect(resultado.total).toBe(1035.62);
    expect(resultado.totalFormateado).toBe("Q. 1,035.62");
    expect(resultado.promedio6).toBe(3000);
    expect(resultado.promedio6Formateado).toBe("Q. 3,000.00");
  });

  test("fin 2026-10-31 con salario 4,000 suma Bono 14 y Aguinaldo", () => {
    const resultado = calcularAcumuladoBono14Aguinaldo({
      fechaInicio: "2020-01-01",
      fechaCorte: "2026-10-31",
      salarioOrdinario: 4000,
    });

    expect(resultado.bono14.montoFormateado).toBe("Q. 1,347.95");
    expect(resultado.aguinaldo.montoFormateado).toBe("Q. 3,671.23");
    expect(resultado.total).toBe(5019.18);
    expect(resultado.totalFormateado).toBe("Q. 5,019.18");
    expect(resultado.promedio6).toBeNull();
  });

  test("promedio de últimos 6 salarios con decimales usa formato de moneda", () => {
    const resultado = calcularAcumuladoBono14Aguinaldo({
      fechaInicio: "2025-12-01",
      fechaCorte: "2026-11-30",
      salarioOrdinario: 4200,
      ultimos6Salarios: [4000, 4100, 4200, 4300, 4400, 4500],
    });

    expect(resultado.aguinaldo.monto).toBe(4200);
    expect(resultado.promedio6).toBe(4250);
    expect(resultado.promedio6Formateado).toBe("Q. 4,250.00");
  });

  test.each([1, 2, 3, 4, 5, 6])(
    "acepta %i salarios y muestra el promedio de los disponibles",
    (cantidad) => {
      const salarios = Array.from(
        { length: cantidad },
        (_, indice) => 3000 + indice * 100,
      );
      const esperado =
        salarios.reduce((acumulado, valor) => acumulado + valor, 0) / cantidad;

      const resultado = calcularAcumuladoBono14Aguinaldo({
        fechaInicio: "2026-07-01",
        fechaCorte: "2026-08-20",
        salarioOrdinario: 3000,
        ultimos6Salarios: salarios,
      });

      expect(resultado.promedio6).toBeCloseTo(esperado, 10);
      expect(resultado.promedio6Formateado).toBe(formatoMoneda(esperado));
      expect(resultado.bono14.monto).toBe(419.18);
      expect(resultado.aguinaldo.monto).toBe(419.18);
      expect(resultado.total).toBe(838.36);
    },
  );

  test("lista inválida de salarios no rompe el cálculo y deja promedio en null", () => {
    const resultado = calcularAcumuladoBono14Aguinaldo({
      fechaInicio: "2026-07-01",
      fechaCorte: "2026-08-20",
      salarioOrdinario: 3000,
      ultimos6Salarios: [3000, -1],
    });

    expect(resultado.bono14.monto).toBe(419.18);
    expect(resultado.aguinaldo.monto).toBe(419.18);
    expect(resultado.promedio6).toBeNull();
    expect(resultado.promedio6Formateado).toBeNull();
  });
});
