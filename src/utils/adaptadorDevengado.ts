export class ErrorDatosDevengado extends Error {
  constructor(mensaje: string) {
    super(mensaje);
    this.name = "ErrorDatosDevengado";
  }
}

const MAX_SALARIOS = 6;

export function normalizarDevengadoA6(valores: readonly number[]): number[] {
  if (valores.length === 0) {
    throw new ErrorDatosDevengado(
      "El devengado debe contener al menos un salario.",
    );
  }
  if (valores.length > MAX_SALARIOS) {
    throw new ErrorDatosDevengado(
      `El devengado no puede contener más de ${MAX_SALARIOS} salarios.`,
    );
  }
  if (
    valores.some(
      (valor) => typeof valor !== "number" || !Number.isFinite(valor) || valor < 0,
    )
  ) {
    throw new ErrorDatosDevengado(
      "El devengado solo puede contener números válidos no negativos.",
    );
  }

  if (valores.length === MAX_SALARIOS) {
    return [...valores];
  }

  const promedio =
    valores.reduce((acumulado, valor) => acumulado + valor, 0) / valores.length;
  const faltantes = MAX_SALARIOS - valores.length;
  return [...valores, ...Array<number>(faltantes).fill(promedio)];
}
