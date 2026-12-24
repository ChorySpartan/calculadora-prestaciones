import { PARAMETROS } from "@/config/parametros";

export class ErrorDatosIndemnizacion extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosIndemnizacion";
  }
}

export interface EntradaIndemnizacion {
  devengado: number[];
  salarioOrdinario: number;
  tiempo: number;
  aplica: boolean;
}

export interface DesgloseIndemnizacion {
  base: number;
  bono14: number;
  aguinaldo: number;
}

export interface ResultadoIndemnizacion extends DesgloseIndemnizacion {
  promedio: number;
  total: number;
}

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function promedioDevengado(devengado: number[]): number {
  const suma = devengado.reduce((acc, valor) => acc + valor, 0);
  return suma / devengado.length;
}

export function calcularIndemnizacion({
  devengado,
  salarioOrdinario,
  tiempo,
  aplica,
}: EntradaIndemnizacion): ResultadoIndemnizacion {
  if (devengado.length !== 6 || devengado.some((v) => !Number.isFinite(v))) {
    throw new ErrorDatosIndemnizacion(
      "El devengado debe contener exactamente 6 meses con valores numéricos válidos.",
    );
  }
  if (!Number.isFinite(salarioOrdinario) || salarioOrdinario < 0) {
    throw new ErrorDatosIndemnizacion(
      "El salario ordinario debe ser un número válido no negativo.",
    );
  }
  if (!Number.isFinite(tiempo) || tiempo < 0) {
    throw new ErrorDatosIndemnizacion(
      "El tiempo servido debe ser un número válido no negativo.",
    );
  }

  if (!aplica || tiempo <= 0) {
    return { promedio: 0, base: 0, bono14: 0, aguinaldo: 0, total: 0 };
  }

  const promedio = promedioDevengado(devengado);
  const ventajas = PARAMETROS.incluirVentajasEnIndemnizacion
    ? 2 * (salarioOrdinario / 12)
    : 0;
  const total = round2((promedio + ventajas) * tiempo);
  const base = round2(promedio * tiempo);
  const bono14 = PARAMETROS.incluirVentajasEnIndemnizacion
    ? round2((salarioOrdinario / 12) * tiempo)
    : 0;
  const aguinaldo = round2(total - base - bono14);

  return {
    promedio,
    base,
    bono14,
    aguinaldo,
    total,
  };
}
