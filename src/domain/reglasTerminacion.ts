import { PARAMETROS } from "@/config/parametros";
import type { TipoTerminacion } from "@/domain/tipos";

export type ReglaIndemnizacion = "si" | "no" | "criterio";

export interface ResultadoReglaIndemnizacion {
  regla: ReglaIndemnizacion;
  motivo: string;
}

export interface ResultadoAplicaIndemnizacion {
  aplica: boolean;
  motivo: string;
}

const MOTIVOS: Record<TipoTerminacion, ResultadoReglaIndemnizacion> = {
  despido_injustificado: {
    regla: "si",
    motivo:
      "Despido directo sin causa justa: corresponde indemnización (Art. 82).",
  },
  despido_indirecto: {
    regla: "si",
    motivo:
      "Despido indirecto o renuncia con causa justa: corresponde indemnización igual que en despido injustificado (Art. 79).",
  },
  despido_justificado: {
    regla: "no",
    motivo:
      "Despido directo con causa justa: no corresponde indemnización (Art. 77).",
  },
  renuncia_voluntaria: {
    regla: "no",
    motivo:
      "Renuncia voluntaria: no corresponde indemnización, salvo pacto o plan de retiro.",
  },
  mutuo_consentimiento: {
    regla: "criterio",
    motivo:
      "Mutuo consentimiento: la indemnización solo aplica si se pactó por escrito.",
  },
  causas_externas: {
    regla: "criterio",
    motivo:
      "Causas externas o legales: la indemnización depende de la causa; consulte a un profesional.",
  },
};

const MOTIVO_PERIODO_PRUEBA = `No corresponde indemnización porque el tiempo laborado es menor al período de prueba (${PARAMETROS.periodoPruebaDias} días).`;

export function reglaIndemnizacion(
  tipo: TipoTerminacion,
): ResultadoReglaIndemnizacion {
  return MOTIVOS[tipo];
}

export function aplicaIndemnizacion(
  tipo: TipoTerminacion,
  diasTotales: number,
  forzar = false,
): ResultadoAplicaIndemnizacion {
  if (diasTotales < PARAMETROS.periodoPruebaDias) {
    return { aplica: false, motivo: MOTIVO_PERIODO_PRUEBA };
  }

  const { regla, motivo } = reglaIndemnizacion(tipo);
  if (regla === "si") {
    return { aplica: true, motivo };
  }
  if (regla === "no") {
    return { aplica: false, motivo };
  }

  if (forzar) {
    return {
      aplica: true,
      motivo: `${motivo} Se aplicará porque el usuario lo marcó explícitamente.`,
    };
  }

  return {
    aplica: false,
    motivo: `${motivo} No se aplicará porque no se marcó explícitamente.`,
  };
}

export function aplicaBono14(_tipo: TipoTerminacion): boolean {
  return true;
}

export function aplicaAguinaldo(_tipo: TipoTerminacion): boolean {
  return true;
}

export function aplicaVacaciones(_tipo: TipoTerminacion): boolean {
  return true;
}

export function aplicaPrestacionesComunes(tipo: TipoTerminacion): {
  bono14: boolean;
  aguinaldo: boolean;
  vacaciones: boolean;
} {
  return {
    bono14: aplicaBono14(tipo),
    aguinaldo: aplicaAguinaldo(tipo),
    vacaciones: aplicaVacaciones(tipo),
  };
}
