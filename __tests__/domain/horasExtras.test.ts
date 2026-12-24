import {
  calcularHorasExtras,
  ErrorDatosHorasExtras,
} from "@/domain/horasExtras";

describe("horasExtras", () => {
  test("salario 4000 y 7 horas: 175.00 diurna, 200.00 mixta, 233.33 nocturna", () => {
    expect(
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: 7,
        jornada: "diurna",
      }).total,
    ).toBe(175);
    expect(
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: 7,
        jornada: "mixta",
      }).total,
    ).toBe(200);
    expect(
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: 7,
        jornada: "nocturna",
      }).total,
    ).toBe(233.33);
  });

  test("12 horas nocturnas con 4000: 400.00", () => {
    expect(
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: 12,
        jornada: "nocturna",
      }).total,
    ).toBe(400);
  });

  test("5 horas mixtas con 4800: 171.43", () => {
    expect(
      calcularHorasExtras({
        salarioOrdinario: 4800,
        horas: 5,
        jornada: "mixta",
      }).total,
    ).toBe(171.43);
  });

  test("la jornada mixta y la nocturna pagan más por hora que la diurna", () => {
    const base = { salarioOrdinario: 4000, horas: 1 };
    const diurna = calcularHorasExtras({
      ...base,
      jornada: "diurna",
    }).valorHoraExtra;
    const mixta = calcularHorasExtras({
      ...base,
      jornada: "mixta",
    }).valorHoraExtra;
    const nocturna = calcularHorasExtras({
      ...base,
      jornada: "nocturna",
    }).valorHoraExtra;
    expect(mixta).toBeGreaterThan(diurna);
    expect(nocturna).toBeGreaterThan(diurna);
    expect(nocturna).toBeGreaterThan(mixta);
  });

  test("entradas inválidas (negativas, NaN/Infinity): lanzan error tipado", () => {
    expect(() =>
      calcularHorasExtras({
        salarioOrdinario: -1,
        horas: 1,
        jornada: "diurna",
      }),
    ).toThrow(ErrorDatosHorasExtras);
    expect(() =>
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: -1,
        jornada: "diurna",
      }),
    ).toThrow(ErrorDatosHorasExtras);
    expect(() =>
      calcularHorasExtras({
        salarioOrdinario: NaN,
        horas: 1,
        jornada: "diurna",
      }),
    ).toThrow(ErrorDatosHorasExtras);
    expect(() =>
      calcularHorasExtras({
        salarioOrdinario: 4000,
        horas: Infinity,
        jornada: "diurna",
      }),
    ).toThrow(ErrorDatosHorasExtras);
  });
});
