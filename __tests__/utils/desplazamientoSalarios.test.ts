import { calcularDesplazamientoSalario } from "@/utils/desplazamientoSalarios";

describe("desplazamiento de salarios en el modal", () => {
  test("los primeros campos se desplazan por índice", () => {
    expect(calcularDesplazamientoSalario(0)).toBe(0);
    expect(calcularDesplazamientoSalario(1)).toBe(76);
    expect(calcularDesplazamientoSalario(2)).toBe(168);
    expect(calcularDesplazamientoSalario(3)).toBe(260);
  });

  test("los salarios 5 y 6 llevan al final del scroll para quedar visibles", () => {
    expect(calcularDesplazamientoSalario(4)).toBe("final");
    expect(calcularDesplazamientoSalario(5)).toBe("final");
  });

  test("índices fuera de rango se limitan al primer o último salario", () => {
    expect(calcularDesplazamientoSalario(-2)).toBe(0);
    expect(calcularDesplazamientoSalario(99)).toBe("final");
  });
});
