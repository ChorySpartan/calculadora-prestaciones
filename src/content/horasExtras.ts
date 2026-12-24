import { ETIQUETAS_JORNADA, OPCIONES_JORNADA } from "./prestaciones";

export { ETIQUETAS_JORNADA, OPCIONES_JORNADA };

export const TEXTOS_HORAS_EXTRAS = {
  titulo: "Horas Extras",
  volverMenu: "‹ Menú principal",
  salarioOrdinario: "Salario ordinario mensual",
  horasTrabajadas: "Horas extras trabajadas",
  jornadaTitulo: "Seleccionar Jornada",
  jornadaAyuda: "La selección se comparte entre los dos formularios.",
  calcular: "Calcular horas extras",
  totalTitulo: "Total de Horas Extras",
  totalAyuda:
    "El total se calcula automáticamente con los datos ingresados.",
  errorSalario: "Ingresa un salario ordinario mayor que Q. 0.00.",
  errorHoras: "Ingresa una cantidad de horas mayor que 0.",
  avisoLegal: "Cálculo de referencia, no constituye asesoría legal.",
} as const;
