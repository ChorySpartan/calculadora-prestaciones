import { TEXTOS_COMPARTIR } from "@/content/compartir";
import { TEXTOS_HORAS_EXTRAS } from "@/content/horasExtras";
import {
  ETIQUETAS_JORNADA,
  ETIQUETAS_TIPO_TERMINACION,
  TEXTOS_RESULTADO,
} from "@/content/prestaciones";
import { TEXTOS_SALARIO_LIQUIDO } from "@/content/salarioLiquido";
import type { ResultadoHorasExtras } from "@/domain/horasExtras";
import type {
  EntradaPrestaciones,
  ResultadoPrestaciones,
} from "@/domain/prestaciones";
import type { ResultadoSalarioLiquido } from "@/domain/salarioLiquido";
import type { Jornada } from "@/domain/tipos";
import { formatoMoneda } from "@/utils/formatoMoneda";
import { parseFechaIso } from "@/utils/validaciones";

function formatearFechaCompartir(iso: string): string {
  const partes = parseFechaIso(iso);
  if (!partes) {
    return "";
  }
  const dd = String(partes.dia).padStart(2, "0");
  const mm = String(partes.mes).padStart(2, "0");
  return `${dd}/${mm}/${partes.anio}`;
}

export function construirTextoCompartirApp(): string {
  return [
    TEXTOS_COMPARTIR.appTitulo,
    TEXTOS_COMPARTIR.appMensaje,
    "",
    TEXTOS_COMPARTIR.avisoLegal,
  ].join("\n");
}

export function construirTextoCompartirPrestaciones(
  entrada: EntradaPrestaciones,
  resultado: ResultadoPrestaciones,
): string {
  const lineas = [
    TEXTOS_COMPARTIR.prestacionesTitulo,
    `${formatearFechaCompartir(entrada.fechaInicio)} – ${formatearFechaCompartir(entrada.fechaFin)}`,
    `${TEXTOS_RESULTADO.terminacion}: ${ETIQUETAS_TIPO_TERMINACION[entrada.tipoTerminacion]}`,
    `${TEXTOS_RESULTADO.jornada}: ${ETIQUETAS_JORNADA[entrada.jornada]}`,
    `${TEXTOS_RESULTADO.promedioSeis}: ${formatoMoneda(resultado.indemnizacion.promedio)}`,
    "",
    TEXTOS_RESULTADO.desgloseTitulo,
    `${TEXTOS_RESULTADO.indemnizacion}: ${formatoMoneda(resultado.indemnizacion.total)}`,
    `  ${TEXTOS_RESULTADO.indemnizacionBase}: ${formatoMoneda(resultado.indemnizacion.base)}`,
    `  ${TEXTOS_RESULTADO.indemnizacionBono14}: ${formatoMoneda(resultado.indemnizacion.bono14)}`,
    `  ${TEXTOS_RESULTADO.indemnizacionAguinaldo}: ${formatoMoneda(resultado.indemnizacion.aguinaldo)}`,
    `${TEXTOS_RESULTADO.bono14}: ${formatoMoneda(resultado.bono14.total)}`,
    `${TEXTOS_RESULTADO.aguinaldo}: ${formatoMoneda(resultado.aguinaldo.total)}`,
    `${TEXTOS_RESULTADO.vacaciones}: ${formatoMoneda(resultado.vacaciones.total)}`,
    `${TEXTOS_RESULTADO.horasExtras}: ${formatoMoneda(resultado.horasExtras.total)}`,
    `${TEXTOS_RESULTADO.total}: ${formatoMoneda(resultado.total)}`,
    "",
    TEXTOS_RESULTADO.avisoLegal,
  ];
  return lineas.join("\n");
}

export function construirTextoCompartirSalarioLiquido(
  resultado: ResultadoSalarioLiquido,
): string {
  return [
    TEXTOS_COMPARTIR.salarioTitulo,
    `${TEXTOS_SALARIO_LIQUIDO.salarioBruto}: ${formatoMoneda(resultado.bruto)}`,
    `${TEXTOS_COMPARTIR.igss}: ${formatoMoneda(resultado.igss)}`,
    `${TEXTOS_SALARIO_LIQUIDO.bonificacion}: ${formatoMoneda(resultado.bonificacion)}`,
    "",
    `${TEXTOS_SALARIO_LIQUIDO.totalTitulo}: ${formatoMoneda(resultado.liquido)}`,
    "",
    TEXTOS_COMPARTIR.avisoLegal,
  ].join("\n");
}

export interface DatosCompartirHorasExtras {
  salarioOrdinario: number;
  horas: number;
  jornada: Jornada;
  resultado: ResultadoHorasExtras;
}

export function construirTextoCompartirHorasExtras({
  salarioOrdinario,
  horas,
  jornada,
  resultado,
}: DatosCompartirHorasExtras): string {
  return [
    TEXTOS_COMPARTIR.horasExtrasTitulo,
    `${TEXTOS_HORAS_EXTRAS.salarioOrdinario}: ${formatoMoneda(salarioOrdinario)}`,
    `${TEXTOS_HORAS_EXTRAS.horasTrabajadas}: ${horas}`,
    `${TEXTOS_HORAS_EXTRAS.jornadaTitulo}: ${ETIQUETAS_JORNADA[jornada]} (${resultado.horasJornada} h)`,
    `${TEXTOS_COMPARTIR.valorHoraExtra}: ${formatoMoneda(resultado.valorHoraExtra)}`,
    "",
    `${TEXTOS_HORAS_EXTRAS.totalTitulo}: ${formatoMoneda(resultado.total)}`,
    "",
    TEXTOS_COMPARTIR.avisoLegal,
  ].join("\n");
}
