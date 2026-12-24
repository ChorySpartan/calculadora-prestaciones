import { formatoMoneda } from "@/utils/formatoMoneda";

describe("formatoMoneda", () => {
  test("formatea con separador de miles y dos decimales", () => {
    expect(formatoMoneda(12345.6)).toBe("Q. 12,345.60");
    expect(formatoMoneda(0)).toBe("Q. 0.00");
    expect(formatoMoneda(1234.5)).toBe("Q. 1,234.50");
    expect(formatoMoneda(1234567.891)).toBe("Q. 1,234,567.89");
  });

  test("redondea a dos decimales sin perder el signo", () => {
    expect(formatoMoneda(0.005)).toBe("Q. 0.01");
    expect(formatoMoneda(-12.5)).toBe("-Q. 12.50");
  });

  test("valores no finitos se muestran como cero", () => {
    expect(formatoMoneda(Number.NaN)).toBe("Q. 0.00");
    expect(formatoMoneda(Number.POSITIVE_INFINITY)).toBe("Q. 0.00");
  });
});
