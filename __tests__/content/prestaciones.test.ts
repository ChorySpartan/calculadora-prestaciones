import {
  ETIQUETAS_JORNADA,
  ETIQUETAS_TIPO_TERMINACION,
  OPCIONES_JORNADA,
  OPCIONES_TIPO_TERMINACION,
  TEXTOS_PRESTACIONES,
  TEXTOS_RESULTADO,
} from "@/content/prestaciones";

describe("contenido de prestaciones", () => {
  test("incluye las 6 opciones de terminación y las 3 jornadas", () => {
    expect(OPCIONES_TIPO_TERMINACION).toHaveLength(6);
    expect(new Set(OPCIONES_TIPO_TERMINACION.map((opcion) => opcion.valor)).size).toBe(6);
    expect(OPCIONES_JORNADA).toHaveLength(3);
    expect(Object.keys(ETIQUETAS_TIPO_TERMINACION)).toHaveLength(6);
    expect(ETIQUETAS_JORNADA).toEqual({
      diurna: "Diurna",
      mixta: "Mixta",
      nocturna: "Nocturna",
    });
  });

  test("conserva los avisos legales y del día de terminación", () => {
    expect(TEXTOS_PRESTACIONES.errorFechaFin).toBe(
      "Ingresa una fecha de finalización igual o posterior a la de inicio.",
    );
    expect(TEXTOS_RESULTADO.avisoDiaTerminacion).toBe(
      "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior.",
    );
    expect(TEXTOS_RESULTADO.avisoLegal).toBe(
      "Cálculo de referencia, no constituye asesoría legal.",
    );
  });
});
