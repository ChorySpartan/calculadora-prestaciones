export const tamanosTexto = {
  titulo: 30,
  tituloSeccion: 20,
  subtitulo: 17,
  cuerpo: 16,
  etiqueta: 14,
  boton: 16,
  auxiliar: 12,
  montoTotal: 22,
} as const;

export const pesosTexto = {
  normal: "400",
  medio: "500",
  seminegrita: "600",
  negrita: "700",
} as const;

export const tipografia = {
  titulo: {
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
  },
  tituloSeccion: {
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.seminegrita,
  },
  etiqueta: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
  },
  cuerpo: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.normal,
  },
  auxiliar: {
    fontSize: tamanosTexto.auxiliar,
    fontWeight: pesosTexto.normal,
  },
} as const;
