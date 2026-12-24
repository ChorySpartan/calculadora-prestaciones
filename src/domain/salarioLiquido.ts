import { PARAMETROS } from "@/config/parametros";

export class ErrorDatosSalarioLiquido extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosSalarioLiquido";
  }
}

export interface EntradaSalarioLiquido {
  bruto: number;
  descontarIgss: boolean;
  bonificacion: boolean;
}

export interface ResultadoSalarioLiquido {
  bruto: number;
  igss: number;
  bonificacion: number;
  liquido: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export function calcularSalarioLiquido({
  bruto,
  descontarIgss,
  bonificacion,
}: EntradaSalarioLiquido): ResultadoSalarioLiquido {
  if (!Number.isFinite(bruto) || bruto < 0) {
    throw new ErrorDatosSalarioLiquido(
      "El salario bruto debe ser un número válido no negativo.",
    );
  }

  const igss = descontarIgss ? round2(bruto * PARAMETROS.igssLaboral) : 0;
  const bonificacionMonto = bonificacion
    ? PARAMETROS.bonificacionIncentivo
    : 0;
  const liquido = round2(bruto - igss + bonificacionMonto);

  return { bruto, igss, bonificacion: bonificacionMonto, liquido };
}
