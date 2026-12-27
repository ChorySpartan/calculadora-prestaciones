import { TEXTOS_BONO14_AGUINALDO } from "@/content/bono14Aguinaldo";
import { TEXTOS_PRESTACIONES } from "@/content/prestaciones";

describe("contenido de Bono 14 y Aguinaldo", () => {
  test("reutiliza los textos de fechas, salario y últimos 6 salarios", () => {
    expect(TEXTOS_BONO14_AGUINALDO.titulo).toBe("Bono 14 y Aguinaldo");
    expect(TEXTOS_BONO14_AGUINALDO.fechaInicio).toBe(
      TEXTOS_PRESTACIONES.fechaInicio,
    );
    expect(TEXTOS_BONO14_AGUINALDO.fechaInicio).toBe(
      "Fecha de Inicio de Contrato Laboral",
    );
    expect(TEXTOS_BONO14_AGUINALDO.fechaCorte).toBe(
      "Fecha de corte o consulta",
    );
    expect(TEXTOS_BONO14_AGUINALDO.salarioOrdinario).toBe(
      TEXTOS_PRESTACIONES.salarioOrdinario,
    );
    expect(TEXTOS_BONO14_AGUINALDO.salariosTitulo).toBe(
      "Últimos 6 salarios percibidos",
    );
    expect(TEXTOS_BONO14_AGUINALDO.avisoOrientativo).toContain("orientativo");
  });
});
