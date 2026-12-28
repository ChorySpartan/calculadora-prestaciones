import {
  ErrorDatosDevengado,
  normalizarDevengadoA6,
} from "@/utils/adaptadorDevengado";

describe("normalizarDevengadoA6", () => {
  test.each([1, 2, 3, 4, 5, 6])(
    "acepta %i salarios y devuelve 6 sin mutar la entrada",
    (cantidad) => {
      const valores = Object.freeze(
        Array.from({ length: cantidad }, (_, indice) => 4000 + indice * 100),
      );
      const esperado =
        valores.reduce((acumulado, valor) => acumulado + valor, 0) /
        valores.length;

      const resultado = normalizarDevengadoA6(valores);

      expect(resultado).toHaveLength(6);
      expect(valores).toHaveLength(cantidad);
      expect(resultado.slice(0, cantidad)).toEqual(valores);
      expect(resultado.slice(cantidad)).toEqual(
        Array(6 - cantidad).fill(esperado),
      );
      expect(
        resultado.reduce((acumulado, valor) => acumulado + valor, 0) / 6,
      ).toBeCloseTo(esperado, 10);
    },
  );

  test("con 6 salarios devuelve una copia independiente", () => {
    const valores = [4000, 4100, 4200, 4300, 4400, 4500];
    const resultado = normalizarDevengadoA6(valores);

    expect(resultado).toEqual(valores);
    expect(resultado).not.toBe(valores);
    resultado[0] = 9999;
    expect(valores[0]).toBe(4000);
  });

  test("acepta ceros como valores no negativos", () => {
    const resultado = normalizarDevengadoA6([0, 4000]);
    expect(resultado).toHaveLength(6);
    expect(resultado).toEqual([0, 4000, 2000, 2000, 2000, 2000]);
  });

  test("lanza error propio si el arreglo está vacío", () => {
    expect(() => normalizarDevengadoA6([])).toThrow(ErrorDatosDevengado);
  });

  test("lanza error propio con más de 6 salarios", () => {
    expect(() =>
      normalizarDevengadoA6([4000, 4000, 4000, 4000, 4000, 4000, 4000]),
    ).toThrow(ErrorDatosDevengado);
  });

  test.each([-1, -0.01])(
    "lanza error propio con valor negativo: %s",
    (valor) => {
      expect(() => normalizarDevengadoA6([4000, valor])).toThrow(
        ErrorDatosDevengado,
      );
    },
  );

  test.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    "lanza error propio con valor no finito: %s",
    (valor) => {
      expect(() => normalizarDevengadoA6([4000, valor])).toThrow(
        ErrorDatosDevengado,
      );
    },
  );
});
