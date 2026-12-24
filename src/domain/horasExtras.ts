import { PARAMETROS } from "@/config/parametros";
import { horasDeJornada } from "@/domain/jornada";
import type { Jornada } from "@/domain/tipos";

export class ErrorDatosHorasExtras extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosHorasExtras";
  }
}

export interface EntradaHorasExtras {
  salarioOrdinario: number;
  horas: number;
  jornada: Jornada;
}

export interface ResultadoHorasExtras {
  horasJornada: number;
  valorHoraOrdinaria: number;
  valorHoraExtra: number;
  total: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function assertFinitoNoNegativo(valor: number, campo: string): void {
  if (!Number.isFinite(valor) || valor < 0) {
    throw new ErrorDatosHorasExtras(
      `${campo} debe ser un número válido no negativo.`,
    );
  }
}

export function calcularHorasExtras({
  salarioOrdinario,
  horas,
  jornada,
}: EntradaHorasExtras): ResultadoHorasExtras {
  assertFinitoNoNegativo(salarioOrdinario, "El salario ordinario");
  assertFinitoNoNegativo(horas, "Las horas extras");

  const horasJornada = horasDeJornada(jornada);
  const valorHoraOrdinaria =
    salarioOrdinario / PARAMETROS.diasBaseMes / horasJornada;
  const valorHoraExtra = valorHoraOrdinaria * PARAMETROS.recargoHoraExtra;
  const total = round2(horas * valorHoraExtra);

  return { horasJornada, valorHoraOrdinaria, valorHoraExtra, total };
}
