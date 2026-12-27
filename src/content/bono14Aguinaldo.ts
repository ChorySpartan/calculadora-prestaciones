import { TEXTOS_PRESTACIONES } from "./prestaciones";

export const TEXTOS_BONO14_AGUINALDO = {
  titulo: "Bono 14 y Aguinaldo",
  volverMenu: "‹ Menú principal",
  fechaInicio: TEXTOS_PRESTACIONES.fechaInicio,
  fechaCorte: "Fecha de corte o consulta",
  salarioOrdinario: TEXTOS_PRESTACIONES.salarioOrdinario,
  ayudaSalarioEtiqueta:
    "Mostrar u ocultar explicación del salario ordinario mensual",
  salarioOrdinarioAyuda: TEXTOS_PRESTACIONES.salarioOrdinarioAyuda,
  salariosTitulo: TEXTOS_PRESTACIONES.salariosTitulo,
  salariosAyuda: TEXTOS_PRESTACIONES.salariosAyuda,
  errorSalarios: TEXTOS_PRESTACIONES.errorSalarios,
  errorSalario: TEXTOS_PRESTACIONES.errorSalarioOrdinario,
  errorRango:
    "Ingresa una fecha de corte igual o posterior a la fecha de inicio.",
  resumenTitulo: "Acumulado proporcional",
  bono14: "Bono 14",
  aguinaldo: "Aguinaldo",
  total: "Total acumulado",
  promedioRecientes: "Promedio de los últimos 6 salarios",
  dias: "días",
  avisoOrientativo:
    "Cálculo orientativo sobre el período indicado. No incluye bonificación incentivo ni horas extras; verifica el resultado con tu empleador o asesoría legal.",
} as const;
