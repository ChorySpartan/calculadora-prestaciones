import {
  agregarMeses,
  construirMesCalendario,
  crearFechaIso,
  diasEnMes,
  esBisiesto,
  esFechaIsoValida,
  esMontoPositivo,
  formatearFecha,
  formatearMes,
  parseFechaIso,
  parsearMonto,
  validarCorreo,
} from "@/utils/validaciones";

describe("validaciones de fechas", () => {
  test("reconoce fechas ISO válidas y años bisiestos", () => {
    expect(esFechaIsoValida("2026-06-30")).toBe(true);
    expect(esFechaIsoValida("2024-02-29")).toBe(true);
    expect(esFechaIsoValida("2026-02-29")).toBe(false);
    expect(esFechaIsoValida("2026-13-01")).toBe(false);
    expect(esFechaIsoValida("2026/06/30")).toBe(false);
    expect(esBisiesto(2024)).toBe(true);
    expect(esBisiesto(2000)).toBe(true);
    expect(esBisiesto(1900)).toBe(false);
    expect(diasEnMes(2026, 2)).toBe(28);
    expect(diasEnMes(2024, 2)).toBe(29);
    expect(diasEnMes(2026, 12)).toBe(31);
  });

  test("formatea fechas como DD / MM / AAAA", () => {
    expect(formatearFecha("2026-06-30")).toBe("30 / 06 / 2026");
    expect(formatearFecha("2026-01-05")).toBe("05 / 01 / 2026");
    expect(formatearFecha("invalida")).toBe("");
    expect(parseFechaIso("2026-12-01")).toEqual({ anio: 2026, mes: 12, dia: 1 });
    expect(crearFechaIso(2026, 2, 5)).toBe("2026-02-05");
  });

  test("agrega meses cruzando el año y formatea el nombre del mes", () => {
    expect(agregarMeses(2026, 12, 1)).toEqual({ anio: 2027, mes: 1 });
    expect(agregarMeses(2026, 1, -1)).toEqual({ anio: 2025, mes: 12 });
    expect(agregarMeses(2026, 6, -14)).toEqual({ anio: 2025, mes: 4 });
    expect(formatearMes(2026, 6)).toBe("Junio 2026");
  });

  test("construye la cuadrícula mensual con celdas completas por semana", () => {
    const celdasJunio2026 = construirMesCalendario(2026, 6);
    expect(celdasJunio2026.length % 7).toBe(0);
    const primera = celdasJunio2026[0];
    expect(primera.iso).toBe("2026-05-31");
    expect(primera.delMes).toBe(false);
    const primeroDeMes = celdasJunio2026.find((celda) => celda.iso === "2026-06-01");
    expect(primeroDeMes).toMatchObject({ dia: 1, delMes: true });
    expect(celdasJunio2026.some((celda) => celda.iso === "2026-06-30")).toBe(true);
  });

  test("la cuadrícula de febrero de 2024 incluye el 29", () => {
    const celdas = construirMesCalendario(2024, 2);
    expect(celdas.some((celda) => celda.iso === "2024-02-29" && celda.delMes)).toBe(true);
  });
});

describe("validaciones de montos y correo", () => {
  test("interpreta montos con Q, espacios y comas de miles", () => {
    expect(parsearMonto("4000")).toBe(4000);
    expect(parsearMonto("Q 12,345.60")).toBe(12345.6);
    expect(parsearMonto("Q. 1,234.5")).toBe(1234.5);
    expect(parsearMonto("")).toBeNull();
    expect(parsearMonto("abc")).toBeNull();
    expect(parsearMonto("-100")).toBeNull();
  });

  test("esMontoPositivo exige un número mayor que cero", () => {
    expect(esMontoPositivo("4000")).toBe(true);
    expect(esMontoPositivo("0")).toBe(false);
    expect(esMontoPositivo("")).toBe(false);
    expect(esMontoPositivo("Q 0.00")).toBe(false);
  });

  test("validarCorreo exige usuario, arroba y dominio con punto", () => {
    expect(validarCorreo("carlos@correo.com")).toBe(true);
    expect(validarCorreo("nombre+etiqueta@sub.correo.gt")).toBe(true);
    expect(validarCorreo("carlos@correo")).toBe(false);
    expect(validarCorreo("carlos.sincorreo")).toBe(false);
    expect(validarCorreo("carlos @correo.com")).toBe(false);
  });
});
