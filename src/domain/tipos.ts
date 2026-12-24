export type TipoTerminacion =
  | "despido_injustificado"
  | "despido_indirecto"
  | "despido_justificado"
  | "renuncia_voluntaria"
  | "mutuo_consentimiento"
  | "causas_externas";

export type Jornada = "diurna" | "mixta" | "nocturna";

export interface DesgloseTiempo {
  anos: number;
  meses: number;
  dias: number;
}

export interface RangoFechas {
  inicio: string;
  fin: string;
}
