import {
  AVISO_LEGAL,
  CORREO_CONTACTO,
  POLITICA_PRIVACIDAD,
  TARJETAS_SABIAS_QUE,
  TEXTOS_CONTACTO,
  URL_POLITICA_PRIVACIDAD,
} from "@/content/informativas";
import { TEXTOS_COMPARTIR } from "@/content/compartir";
import {
  construirCuerpoContacto,
  construirUrlCorreoContacto,
} from "@/utils/correoContacto";

describe("contenido informativo P15", () => {
  test("cada tarjeta de Sabías que cita artículo y fecha de revisión", () => {
    expect(TARJETAS_SABIAS_QUE.length).toBeGreaterThan(0);
    for (const tarjeta of TARJETAS_SABIAS_QUE) {
      expect(tarjeta.titulo.length).toBeGreaterThan(0);
      expect(tarjeta.texto.length).toBeGreaterThan(0);
      expect(tarjeta.articulo.length).toBeGreaterThan(0);
      expect(tarjeta.revision).toBe("diciembre de 2026");
    }
  });

  test("incluye las 3 tarjetas nuevas de salario ordinario y comisiones", () => {
    expect(TARJETAS_SABIAS_QUE).toHaveLength(10);
    const salarioOrdinario = TARJETAS_SABIAS_QUE.find((item) =>
      item.titulo.includes("Salario ordinario en Guatemala"),
    );
    expect(salarioOrdinario?.texto).toContain("Q. 250.00");
    expect(salarioOrdinario?.texto).toContain("IGSS e ISR");
    expect(salarioOrdinario?.texto).toContain("bonificación incentivo");

    const comisiones = TARJETAS_SABIAS_QUE.find((item) =>
      item.titulo.includes("Comisiones regulares"),
    );
    expect(comisiones?.texto).toContain("habitual");
    expect(comisiones?.articulo).toContain("Art. 88");
    expect(comisiones?.articulo).toContain("Decreto 1441");

    const tipos = TARJETAS_SABIAS_QUE.find((item) =>
      item.titulo.includes("Tipos de comisiones"),
    );
    for (const tipo of [
      "ventas",
      "cobros",
      "recuperación de cartera",
      "producción",
      "destajo",
      "metas",
    ]) {
      expect(tipos?.texto).toContain(tipo);
    }
  });

  test("ya no muestra el texto del menú de compartir de Android", () => {
    expect("subtituloMenu" in TEXTOS_COMPARTIR).toBe(false);
  });

  test("incluye la tarjeta de bono 14 y aguinaldo no pagados con artículo verificado", () => {
    const tarjeta = TARJETAS_SABIAS_QUE.find((item) =>
      item.titulo.toLowerCase().includes("no te pagaron"),
    );
    expect(tarjeta).toBeDefined();
    expect(tarjeta?.texto).toContain("bono 14");
    expect(tarjeta?.texto).toContain("aguinaldo");
    expect(tarjeta?.texto).toContain("indemnización");
    expect(tarjeta?.articulo).toContain("Decreto 42-92");
    expect(tarjeta?.articulo).toContain("Decreto 76-78");
  });

  test("la política de privacidad tiene secciones, fecha y URL pública", () => {
    expect(POLITICA_PRIVACIDAD.actualizado).toContain("diciembre de 2026");
    expect(POLITICA_PRIVACIDAD.urlPublica).toBe(
      "https://calculadora-prestaciones-gt.netlify.app/",
    );
    expect(URL_POLITICA_PRIVACIDAD).toBe(POLITICA_PRIVACIDAD.urlPublica);
    expect(POLITICA_PRIVACIDAD.secciones.length).toBeGreaterThan(3);
    for (const seccion of POLITICA_PRIVACIDAD.secciones) {
      expect(seccion.titulo.length).toBeGreaterThan(0);
      expect(seccion.parrafos.length).toBeGreaterThan(0);
    }
    expect(AVISO_LEGAL).toBe(
      "Cálculo de referencia, no constituye asesoría legal.",
    );
  });

  test("el correo de contacto definitivo está configurado", () => {
    expect(CORREO_CONTACTO).toBe("inquisidor720@gmail.com");
  });

  test("Contacto valida correo y mensaje con textos claros", () => {
    expect(TEXTOS_CONTACTO.errorCorreo).toBe(
      "Revisa el formato del correo, por ejemplo nombre@correo.com.",
    );
    expect(TEXTOS_CONTACTO.errorMensaje).toBe(
      "Escribe tu pregunta o sugerencia.",
    );
  });

  test("construye el correo con asunto y cuerpo codificados sin destinatario inventado", () => {
    const cuerpo = construirCuerpoContacto({
      nombre: "Carlos",
      correo: "carlos@correo.com",
      mensaje: "Hola, tengo una duda.",
    });
    expect(cuerpo).toBe(
      "Nombre: Carlos\nCorreo: carlos@correo.com\n\nHola, tengo una duda.",
    );
    const url = construirUrlCorreoContacto("", {
      nombre: "Carlos",
      correo: "carlos@correo.com",
      mensaje: "Hola & consulta",
    });
    expect(url.startsWith("mailto:?subject=")).toBe(true);
    expect(url).toContain(
      `subject=${encodeURIComponent(TEXTOS_CONTACTO.asuntoCorreo)}`,
    );
    expect(url).toContain(encodeURIComponent("Hola & consulta"));
  });
});
