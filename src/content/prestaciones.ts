import type { OpcionSelector } from "@/components/SelectorModal";
import type { Jornada, TipoTerminacion } from "@/domain/tipos";

export const OPCIONES_TIPO_TERMINACION: readonly OpcionSelector<TipoTerminacion>[] = [
  {
    valor: "mutuo_consentimiento",
    titulo: "Mutuo consentimiento",
    descripcion:
      "Ambas partes deciden terminar la relación (se recomienda dejar constancia escrita / finiquito y respetar derechos irrenunciables).",
  },
  {
    valor: "despido_justificado",
    titulo: "Despido directo con causa justa",
    descripcion:
      "Por faltas graves del trabajador (como ausencias injustificadas, falta de probidad o actos inmorales). Debe comunicarse por escrito indicando la causa; si el empleador no la prueba en juicio, se activa el reclamo de indemnización y daños.",
  },
  {
    valor: "despido_injustificado",
    titulo: "Despido directo sin causa justa (injustificado)",
    descripcion:
      "Por decisión unilateral, reestructuración o causas ajenas al trabajador.",
  },
  {
    valor: "despido_indirecto",
    titulo: "Despido indirecto / renuncia con causa justa",
    descripcion:
      "Cuando el empleador incurre en incumplimientos graves o hechos que justifican el retiro del trabajador, quien comunica la terminación y cesa labores.",
  },
  {
    valor: "renuncia_voluntaria",
    titulo: "Renuncia voluntaria / preaviso",
    descripcion:
      "Salida por decisión del trabajador (revisar reglas de preaviso y posibles efectos por incumplimiento según el caso).",
  },
  {
    valor: "causas_externas",
    titulo: "Causas externas o legales",
    descripcion:
      "Muerte del trabajador o del empleador, incapacidad, fuerza mayor/caso fortuito o insolvencia/quiebra, dejando a salvo los derechos que correspondan.",
  },
];

export const OPCIONES_JORNADA: readonly OpcionSelector<Jornada>[] = [
  { valor: "diurna", titulo: "Jornada Diurna" },
  { valor: "mixta", titulo: "Jornada Mixta" },
  { valor: "nocturna", titulo: "Jornada Nocturna" },
];

export const ETIQUETAS_TIPO_TERMINACION: Record<TipoTerminacion, string> = {
  mutuo_consentimiento: "Mutuo consentimiento",
  despido_justificado: "Despido con causa justa",
  despido_injustificado: "Despido injustificado",
  despido_indirecto: "Despido indirecto",
  renuncia_voluntaria: "Renuncia voluntaria",
  causas_externas: "Causas externas o legales",
};

export const ETIQUETAS_JORNADA: Record<Jornada, string> = {
  diurna: "Diurna",
  mixta: "Mixta",
  nocturna: "Nocturna",
};

export const TEXTOS_PRESTACIONES = {
  titulo: "Prestaciones",
  volverMenu: "‹ Menú principal",
  fechaInicio: "Fecha de Inicio de Contrato Laboral",
  fechaFin: "Fecha de Finalización de Contrato Laboral",
  tipoTerminacion: "Tipo de Terminación del Contrato",
  tipoTerminacionSubtitulo: "Elige una opción.",
  salariosTitulo: "Últimos 6 salarios percibidos",
  salariosAyuda:
    "Total devengado en el mes (sueldo, comisiones y horas extras habituales; sin bonificación incentivo ni viáticos).",
  salarioOrdinario: "Salario ordinario mensual",
  salarioOrdinarioAyuda:
    "Tu sueldo base mensual más las comisiones regulares. Sin horas extras ni bonificación incentivo. Si no tienes comisiones, escribe tu sueldo.",
  jornadaTitulo: "Seleccionar Jornada",
  jornadaAyuda: "La selección se comparte entre los dos formularios.",
  conceptosTitulo: "Conceptos a incluir",
  conceptosAyuda: "Marca las opciones que correspondan.",
  indemnizacion: "Indemnización",
  bono14: "Bono 14",
  aguinaldo: "Aguinaldo",
  vacaciones: "Pago de Vacaciones Pendientes",
  horasExtras: "Horas Extras Pendientes",
  periodosPendientes: "Períodos pendientes",
  periodosPendientesAyuda:
    "Un período de vacaciones es el lapso continuo o acordado de descanso pagado al que tienes derecho por tu antigüedad laboral. El artículo 130 del Código de Trabajo establece 15 días hábiles por cada año continuo de trabajo con el mismo patrono (con un mínimo de 150 días laborados en el último año).",
  diasPendientes: "Días Pendientes",
  diasPendientesAyuda:
    "Los días pendientes de vacaciones son el saldo de días que ya generaste por trabajar pero que aún no has disfrutado ni cobrado.",
  diasAnteriores: "Días pendientes de períodos anteriores",
  diasGozados: "Días ya gozados del período en curso",
  diasGenerados: "Días generados en el período en curso",
  totalDias: "Total de días a pagar",
  promedioVacaciones: "Promedio mensual del último año (opcional)",
  promedioVacacionesAyuda:
    "Incluye comisiones y horas extras. Si lo dejas vacío usaremos el promedio de tus salarios ingresados.",
  horasExtrasCantidad: "Cantidad de horas",
  calcular: "Calcular Prestaciones",
  errorFechaFin:
    "Ingresa una fecha de finalización igual o posterior a la de inicio.",
  errorSalarios:
    "Ingresa todos los salarios indicados. Usa montos mayores que Q. 0.00.",
  errorSalarioOrdinario: "Ingresa un salario ordinario mayor que Q. 0.00.",
  errorPromedio:
    "Ingresa un monto válido o deja vacío el promedio de vacaciones.",
  errorDias:
    "Ingresa una cantidad de días válida (mayor o igual a 0).",
  errorHoras: "Ingresa una cantidad de horas mayor que 0.",
  errorConceptos: "Marca al menos un concepto a incluir.",
  resumenErrores: "Corrige los campos marcados para continuar.",
} as const;

export const TEXTOS_RESULTADO = {
  titulo: "Resultado de prestaciones",
  volver: "‹ Prestaciones",
  resumenTitulo: "Resumen del caso",
  fechasContrato: "Fechas del contrato",
  terminacion: "Terminación",
  jornada: "Jornada",
  promedioSeis: "Promedio de 6 salarios",
  desgloseTitulo: "Desglose del cálculo",
  indemnizacion: "Indemnización",
  indemnizacionBase: "Base por tiempo",
  indemnizacionBono14: "Alícuota de bono 14",
  indemnizacionAguinaldo: "Alícuota de aguinaldo",
  bono14: "Bono 14",
  aguinaldo: "Aguinaldo",
  vacaciones: "Pago de Vacaciones Pendientes",
  horasExtras: "Horas extras",
  total: "Total a Recibir",
  avisoDiaTerminacion:
    "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior.",
  avisoLegal: "Cálculo de referencia, no constituye asesoría legal.",
  errorCarga: "No se pudieron cargar los datos del cálculo. Vuelve al formulario.",
} as const;
