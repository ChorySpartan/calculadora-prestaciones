import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
  tipografia,
} from "@/theme";

describe("tema", () => {
  test("tokens de color verde y blanco según DISENO.md", () => {
    expect(colores.fondo).toBe("#F8FAFB");
    expect(colores.tarjeta).toBe("#FFFFFF");
    expect(colores.borde).toBe("#DDE5E8");
    expect(colores.texto).toBe("#14202B");
    expect(colores.textoSuave).toBe("#5B6B76");
    expect(colores.primario).toBe("#17604F");
    expect(colores.primarioSuave).toBe("#E8F3EF");
    expect(colores.error).toBe("#B3261E");
    expect(colores.deshabilitado).toBe("#E3E8E8");
  });

  test("ningún texto baja de 12 sp y los controles miden al menos 48 dp", () => {
    const tamanos = Object.values(tamanosTexto);
    expect(tamanos.every((valor) => valor >= 12)).toBe(true);
    expect(dimensiones.tactilMinimo).toBe(48);
    expect(dimensiones.botonAltura).toBeGreaterThanOrEqual(48);
    expect(espaciado.md).toBe(12);
    expect(radios.tarjeta).toBe(16);
    expect(bordes.fino).toBe(1);
    expect(pesosTexto.negrita).toBe("700");
    expect(tipografia.titulo.fontSize).toBeGreaterThanOrEqual(28);
  });
});
