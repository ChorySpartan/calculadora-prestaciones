export function formatoMoneda(valor: number): string {
  if (!Number.isFinite(valor)) {
    return "Q. 0.00";
  }

  const negativo = valor < 0;
  const absoluto = Math.abs(valor);
  const redondeado = Math.round((absoluto + Number.EPSILON) * 100) / 100;
  const [entero, decimales] = redondeado.toFixed(2).split(".");
  const enteroConSeparador = entero.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return `${negativo ? "-" : ""}Q. ${enteroConSeparador}.${decimales}`;
}
