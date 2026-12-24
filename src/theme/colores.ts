export const colores = {
  fondo: "#F8FAFB",
  tarjeta: "#FFFFFF",
  borde: "#DDE5E8",
  texto: "#14202B",
  textoSuave: "#5B6B76",
  primario: "#17604F",
  primarioSuave: "#E8F3EF",
  textoPrimario: "#FFFFFF",
  error: "#B3261E",
  errorSuave: "#FCEEEE",
  deshabilitado: "#E3E8E8",
  textoSobreDeshabilitado: "#6B777B",
  transparente: "transparent",
} as const;

export type Colores = typeof colores;
