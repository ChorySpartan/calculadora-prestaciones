import {
  ETIQUETAS_JORNADA,
  OPCIONES_JORNADA,
  TEXTOS_HORAS_EXTRAS,
} from "@/content/horasExtras";
import { TEXTOS_SALARIO_LIQUIDO } from "@/content/salarioLiquido";

describe("contenido de Salario Líquido y Horas Extras", () => {
  test("centraliza etiquetas y ayudas de ambas pantallas", () => {
    expect(TEXTOS_SALARIO_LIQUIDO.totalTitulo).toBe(
      "Total de salario líquido",
    );
    expect(TEXTOS_SALARIO_LIQUIDO.totalAyuda).toBe(
      "El total se calcula automáticamente con los datos ingresados.",
    );
    expect(TEXTOS_SALARIO_LIQUIDO.avisoLegal).toBe(
      "Cálculo de referencia, no constituye asesoría legal.",
    );
    expect(TEXTOS_HORAS_EXTRAS.salarioOrdinario).toBe(
      "Salario ordinario mensual",
    );
    expect(TEXTOS_HORAS_EXTRAS.jornadaAyuda).toBe(
      "La selección se comparte entre los dos formularios.",
    );
  });

  test("reutiliza las opciones de jornada compartidas", () => {
    expect(OPCIONES_JORNADA.map((opcion) => opcion.valor)).toEqual([
      "diurna",
      "mixta",
      "nocturna",
    ]);
    expect(ETIQUETAS_JORNADA.mixta).toBe("Mixta");
  });
});
