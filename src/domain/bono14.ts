import { PARAMETROS } from "@/config/parametros";
import { diasInclusivos, inicioPeriodoBono } from "@/domain/fechas";

export class ErrorDatosBono14 extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosBono14";
  }
}

export interface EntradaBono14 {
  salarioOrdinario: number;
  inicio: string;
  fin: string;
}

export interface ResultadoBono14 {
  dias: number;
  diasEfectivos: number;
  total: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export function calcularBono14({
  salarioOrdinario,
  inicio,
  fin,
}: EntradaBono14): ResultadoBono14 {
  if (!Number.isFinite(salarioOrdinario) || salarioOrdinario < 0) {
    throw new ErrorDatosBono14(
      "El salario ordinario debe ser un número válido no negativo.",
    );
  }

  const inicioPeriodo = inicioPeriodoBono(fin);
  const inicioEfectivo = inicio > inicioPeriodo ? inicio : inicioPeriodo;
  const dias = diasInclusivos(inicioEfectivo, fin);
  const diasEfectivos = Math.min(dias, PARAMETROS.diasBaseAnio);
  const total = round2(
    (salarioOrdinario * diasEfectivos) / PARAMETROS.diasBaseAnio,
  );

  return { dias, diasEfectivos, total };
}
