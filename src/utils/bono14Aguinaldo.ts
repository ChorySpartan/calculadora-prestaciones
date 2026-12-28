import { calcularAguinaldo } from "@/domain/aguinaldo";
import { calcularBono14 } from "@/domain/bono14";
import {
  ErrorDatosDevengado,
  normalizarDevengadoA6,
} from "@/utils/adaptadorDevengado";
import { formatoMoneda } from "@/utils/formatoMoneda";

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export interface EntradaAcumuladoBono14Aguinaldo {
  fechaInicio: string;
  fechaCorte: string;
  salarioOrdinario: number;
  ultimos6Salarios?: readonly number[];
}

export interface ConceptoAcumuladoBono14Aguinaldo {
  dias: number;
  diasEfectivos: number;
  monto: number;
  montoFormateado: string;
}

export interface ResultadoAcumuladoBono14Aguinaldo {
  bono14: ConceptoAcumuladoBono14Aguinaldo;
  aguinaldo: ConceptoAcumuladoBono14Aguinaldo;
  total: number;
  totalFormateado: string;
  promedio6: number | null;
  promedio6Formateado: string | null;
}

export function calcularAcumuladoBono14Aguinaldo({
  fechaInicio,
  fechaCorte,
  salarioOrdinario,
  ultimos6Salarios = [],
}: EntradaAcumuladoBono14Aguinaldo): ResultadoAcumuladoBono14Aguinaldo {
  const bono14 = calcularBono14({
    salarioOrdinario,
    inicio: fechaInicio,
    fin: fechaCorte,
  });
  const aguinaldo = calcularAguinaldo({
    salarioOrdinario,
    inicio: fechaInicio,
    fin: fechaCorte,
  });

  const total = round2(bono14.total + aguinaldo.total);

  let promedio6: number | null = null;
  if (ultimos6Salarios.length > 0) {
    try {
      const normalizados = normalizarDevengadoA6(ultimos6Salarios);
      const suma = normalizados.reduce((acumulado, valor) => acumulado + valor, 0);
      promedio6 = round2(suma / normalizados.length);
    } catch (error) {
      if (!(error instanceof ErrorDatosDevengado)) {
        throw error;
      }
    }
  }

  return {
    bono14: {
      dias: bono14.dias,
      diasEfectivos: bono14.diasEfectivos,
      monto: bono14.total,
      montoFormateado: formatoMoneda(bono14.total),
    },
    aguinaldo: {
      dias: aguinaldo.dias,
      diasEfectivos: aguinaldo.diasEfectivos,
      monto: aguinaldo.total,
      montoFormateado: formatoMoneda(aguinaldo.total),
    },
    total,
    totalFormateado: formatoMoneda(total),
    promedio6,
    promedio6Formateado:
      promedio6 !== null ? formatoMoneda(promedio6) : null,
  };
}
