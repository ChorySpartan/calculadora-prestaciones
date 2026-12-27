export const ALTO_FILA_SALARIO = 92;
export const INDICE_SCROLL_FINAL = 4;
export const MAX_SALARIOS = 6;

export function calcularDesplazamientoSalario(
  indice: number,
  altoFila: number = ALTO_FILA_SALARIO,
): number | "final" {
  const indiceSeguro = Math.max(0, Math.min(MAX_SALARIOS - 1, indice));
  if (indiceSeguro >= INDICE_SCROLL_FINAL) {
    return "final";
  }
  return Math.max(0, indiceSeguro * altoFila - 16);
}
