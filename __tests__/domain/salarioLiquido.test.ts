import {
  calcularSalarioLiquido,
  ErrorDatosSalarioLiquido,
} from "@/domain/salarioLiquido";

describe("salarioLiquido", () => {
  test("bruto 4000, IGSS activo y bonificación activa: IGSS 193.20, líquido 4056.80", () => {
    const r = calcularSalarioLiquido({
      bruto: 4000,
      descontarIgss: true,
      bonificacion: true,
    });
    expect(r.igss).toBe(193.2);
    expect(r.liquido).toBe(4056.8);
  });

  test("sin IGSS: IGSS 0.00", () => {
    const r = calcularSalarioLiquido({
      bruto: 4000,
      descontarIgss: false,
      bonificacion: true,
    });
    expect(r.igss).toBe(0);
    expect(r.liquido).toBe(4250);
  });

  test("la bonificación no entra en la base del IGSS", () => {
    const conBonificacion = calcularSalarioLiquido({
      bruto: 4000,
      descontarIgss: true,
      bonificacion: true,
    });
    const sinBonificacion = calcularSalarioLiquido({
      bruto: 4000,
      descontarIgss: true,
      bonificacion: false,
    });
    expect(conBonificacion.igss).toBe(sinBonificacion.igss);
    expect(conBonificacion.igss).toBe(193.2);
    expect(conBonificacion.liquido - sinBonificacion.liquido).toBe(250);
  });

  test("bruto negativo, NaN o Infinity: lanza error tipado", () => {
    expect(() =>
      calcularSalarioLiquido({
        bruto: -1,
        descontarIgss: true,
        bonificacion: true,
      }),
    ).toThrow(ErrorDatosSalarioLiquido);
    expect(() =>
      calcularSalarioLiquido({
        bruto: NaN,
        descontarIgss: true,
        bonificacion: true,
      }),
    ).toThrow(ErrorDatosSalarioLiquido);
    expect(() =>
      calcularSalarioLiquido({
        bruto: Infinity,
        descontarIgss: true,
        bonificacion: true,
      }),
    ).toThrow(ErrorDatosSalarioLiquido);
  });
});
