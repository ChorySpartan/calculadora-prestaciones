import { PARAMETROS } from "@/config/parametros";

export class ErrorDatosVacaciones extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosVacaciones";
  }
}

export interface EntradaVacaciones {
  meses: number;
  dias: number;
  periodosPendientes: number;
  diasAnteriores: number;
  diasGozadosEnCurso: number;
  promedio: number;
  anosCompletos: number;
}

export interface ResultadoVacaciones {
  generadosEnCurso: number;
  pendientesEnCurso: number;
  totalDias: number;
  pagoPeriodos: number;
  pagoDias: number;
  total: number;
  aviso?: string;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function assertFinitoNoNegativo(valor: number, campo: string): void {
  if (!Number.isFinite(valor) || valor < 0) {
    throw new ErrorDatosVacaciones(
      `${campo} debe ser un número válido no negativo.`,
    );
  }
}

export function calcularVacaciones({
  meses,
  dias,
  periodosPendientes,
  diasAnteriores,
  diasGozadosEnCurso,
  promedio,
  anosCompletos,
}: EntradaVacaciones): ResultadoVacaciones {
  const campos: [number, string][] = [
    [meses, "Los meses"],
    [dias, "Los días"],
    [periodosPendientes, "Los períodos pendientes"],
    [diasAnteriores, "Los días pendientes de períodos anteriores"],
    [diasGozadosEnCurso, "Los días gozados en curso"],
    [promedio, "El promedio"],
    [anosCompletos, "Los años completos"],
  ];
  for (const [valor, campo] of campos) {
    assertFinitoNoNegativo(valor, campo);
  }

  const maxPeriodos = Math.min(
    PARAMETROS.maxPeriodosVacaciones,
    anosCompletos,
  );
  if (periodosPendientes > maxPeriodos) {
    throw new ErrorDatosVacaciones(
      `Los períodos pendientes no pueden superar ${maxPeriodos} (mínimo entre ${PARAMETROS.maxPeriodosVacaciones} y los años completos laborados).`,
    );
  }

  const generadosEnCurso =
    PARAMETROS.vacacionesPorMes * meses +
    (PARAMETROS.vacacionesPorMes / PARAMETROS.diasBaseMes) * dias;
  const pendientesEnCurso = Math.max(0, generadosEnCurso - diasGozadosEnCurso);
  const totalDias =
    periodosPendientes * PARAMETROS.vacacionesPorPeriodo +
    diasAnteriores +
    pendientesEnCurso;
  const valorDia = promedio / PARAMETROS.diasBaseMes;
  const total = round2(totalDias * valorDia);
  const pagoPeriodos = round2(
    periodosPendientes * PARAMETROS.vacacionesPorPeriodo * valorDia,
  );
  const pagoDias = round2(total - pagoPeriodos);

  const resultado: ResultadoVacaciones = {
    generadosEnCurso,
    pendientesEnCurso,
    totalDias,
    pagoPeriodos,
    pagoDias,
    total,
  };

  if (diasGozadosEnCurso > generadosEnCurso) {
    resultado.aviso =
      "Indicaste más días gozados de los que has generado en este período. Los días pendientes del período en curso quedan en 0.";
  }

  return resultado;
}
