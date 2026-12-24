import { PARAMETROS } from "@/config/parametros";
import type { Jornada } from "@/domain/tipos";

export function horasDeJornada(jornada: Jornada): number {
  return PARAMETROS.horasJornada[jornada];
}
