import { PARAMETROS } from "@/config/parametros";
import { diasInclusivos, inicioPeriodoAguinaldo } from "@/domain/fechas";

export class ErrorDatosAguinaldo extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosAguinaldo";
  }
}

export interface EntradaAguinaldo {
  salarioOrdinario: number;
  inicio: string;
  fin: string;
}

export interface ResultadoAguinaldo {
  dias: number;
  diasEfectivos: number;
  total: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export function calcularAguinaldo({
  salarioOrdinario,
  inicio,
  fin,
}: EntradaAguinaldo): ResultadoAguinaldo {
  if (!Number.isFinite(salarioOrdinario) || salarioOrdinario < 0) {
    throw new ErrorDatosAguinaldo(
      "El salario ordinario debe ser un número válido no negativo.",
    );
  }

  const inicioPeriodo = inicioPeriodoAguinaldo(fin);
  const inicioEfectivo = inicio > inicioPeriodo ? inicio : inicioPeriodo;
  const dias = diasInclusivos(inicioEfectivo, fin);
  const diasEfectivos = Math.min(dias, PARAMETROS.diasBaseAnio);
  const total = round2(
    (salarioOrdinario * diasEfectivos) / PARAMETROS.diasBaseAnio,
  );

  return { dias, diasEfectivos, total };
}
