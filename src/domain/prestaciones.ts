import { calcularAguinaldo } from "@/domain/aguinaldo";
import { calcularBono14 } from "@/domain/bono14";
import { anosMesesDias, diasInclusivos, tiempoServido } from "@/domain/fechas";
import { calcularHorasExtras } from "@/domain/horasExtras";
import { calcularIndemnizacion } from "@/domain/indemnizacion";
import { aplicaIndemnizacion, aplicaPrestacionesComunes } from "@/domain/reglasTerminacion";
import type { Jornada, TipoTerminacion } from "@/domain/tipos";
import { calcularVacaciones, type ResultadoVacaciones } from "@/domain/vacaciones";

export interface EntradaPrestaciones {
  fechaInicio: string;
  fechaFin: string;
  tipoTerminacion: TipoTerminacion;
  jornada: Jornada;
  devengado: number[];
  salarioOrdinario: number;
  promedioVacaciones?: number | null;
  periodosPendientes: number;
  diasAnteriores: number;
  diasGozadosEnCurso: number;
  horasExtras: number;
  forzarIndemnizacion?: boolean;
  incluir: {
    indemnizacion: boolean;
    bono14: boolean;
    aguinaldo: boolean;
    vacaciones: boolean;
    horasExtras: boolean;
  };
}

export interface ResultadoPrestaciones {
  tiempo: {
    anos: number;
    meses: number;
    dias: number;
    tiempoServido: number;
    diasTotales: number;
  };
  indemnizacion: {
    aplica: boolean;
    motivo: string;
    promedio: number;
    base: number;
    bono14: number;
    aguinaldo: number;
    total: number;
  };
  bono14: { dias: number; diasEfectivos: number; total: number };
  aguinaldo: { dias: number; diasEfectivos: number; total: number };
  vacaciones: ResultadoVacaciones & { promedioUsado: number };
  horasExtras: { horasJornada: number; valorHoraExtra: number; total: number };
  total: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function promedioDevengado(devengado: number[]): number {
  return devengado.reduce((a, b) => a + b, 0) / devengado.length;
}

export function calcularPrestaciones(
  entrada: EntradaPrestaciones,
): ResultadoPrestaciones {
  const desgloseTiempo = anosMesesDias(entrada.fechaInicio, entrada.fechaFin);
  const ts = tiempoServido(entrada.fechaInicio, entrada.fechaFin);
  const diasTotales = diasInclusivos(entrada.fechaInicio, entrada.fechaFin);

  const reglaInd = aplicaIndemnizacion(
    entrada.tipoTerminacion,
    diasTotales,
    entrada.forzarIndemnizacion ?? false,
  );
  const comunes = aplicaPrestacionesComunes(entrada.tipoTerminacion);

  const indemnizacionCalc = calcularIndemnizacion({
    devengado: entrada.devengado,
    salarioOrdinario: entrada.salarioOrdinario,
    tiempo: ts,
    aplica: entrada.incluir.indemnizacion && reglaInd.aplica,
  });

  const bono14Calc = entrada.incluir.bono14 && comunes.bono14
    ? calcularBono14({
        salarioOrdinario: entrada.salarioOrdinario,
        inicio: entrada.fechaInicio,
        fin: entrada.fechaFin,
      })
    : { dias: 0, diasEfectivos: 0, total: 0 };

  const aguinaldoCalc = entrada.incluir.aguinaldo && comunes.aguinaldo
    ? calcularAguinaldo({
        salarioOrdinario: entrada.salarioOrdinario,
        inicio: entrada.fechaInicio,
        fin: entrada.fechaFin,
      })
    : { dias: 0, diasEfectivos: 0, total: 0 };

  const promedioVac =
    entrada.promedioVacaciones != null
      ? entrada.promedioVacaciones
      : promedioDevengado(entrada.devengado);

  const vacacionesCalc = entrada.incluir.vacaciones && comunes.vacaciones
    ? {
        ...calcularVacaciones({
          meses: desgloseTiempo.meses,
          dias: desgloseTiempo.dias,
          periodosPendientes: entrada.periodosPendientes,
          diasAnteriores: entrada.diasAnteriores,
          diasGozadosEnCurso: entrada.diasGozadosEnCurso,
          promedio: promedioVac,
          anosCompletos: desgloseTiempo.anos,
        }),
        promedioUsado: promedioVac,
      }
    : {
        generadosEnCurso: 0,
        pendientesEnCurso: 0,
        totalDias: 0,
        pagoPeriodos: 0,
        pagoDias: 0,
        total: 0,
        promedioUsado: promedioVac,
      };

  const horasCalc = entrada.incluir.horasExtras
    ? calcularHorasExtras({
        salarioOrdinario: entrada.salarioOrdinario,
        horas: entrada.horasExtras,
        jornada: entrada.jornada,
      })
    : { horasJornada: 0, valorHoraOrdinaria: 0, valorHoraExtra: 0, total: 0 };

  const total = round2(
    indemnizacionCalc.total +
      bono14Calc.total +
      aguinaldoCalc.total +
      vacacionesCalc.total +
      horasCalc.total,
  );

  return {
    tiempo: {
      ...desgloseTiempo,
      tiempoServido: ts,
      diasTotales,
    },
    indemnizacion: {
      aplica: entrada.incluir.indemnizacion && reglaInd.aplica,
      motivo: reglaInd.motivo,
      promedio: indemnizacionCalc.promedio,
      base: indemnizacionCalc.base,
      bono14: indemnizacionCalc.bono14,
      aguinaldo: indemnizacionCalc.aguinaldo,
      total: indemnizacionCalc.total,
    },
    bono14: bono14Calc,
    aguinaldo: aguinaldoCalc,
    vacaciones: vacacionesCalc,
    horasExtras: {
      horasJornada: horasCalc.horasJornada,
      valorHoraExtra: horasCalc.valorHoraExtra,
      total: horasCalc.total,
    },
    total,
  };
}
