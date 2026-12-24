import type { DesgloseTiempo, RangoFechas } from "./tipos";

export class ErrorRangoFechas extends Error {
  readonly inicio: string;
  readonly fin: string;

  constructor(inicio: string, fin: string) {
    super(
      `La fecha final (${fin}) no puede ser anterior a la fecha inicial (${inicio}).`,
    );
    this.name = "ErrorRangoFechas";
    this.inicio = inicio;
    this.fin = fin;
  }
}

function assertFechaIso(valor: string, campo: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    throw new Error(`La fecha ${campo} no tiene formato AAAA-MM-DD: ${valor}`);
  }
  const [y, m, d] = valor.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  if (
    utc.getUTCFullYear() !== y ||
    utc.getUTCMonth() !== m - 1 ||
    utc.getUTCDate() !== d
  ) {
    throw new Error(`La fecha ${campo} no es válida: ${valor}`);
  }
}

function parseIso(iso: string): { y: number; m: number; d: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
}

function toIso(y: number, m: number, d: number): string {
  const mm = String(m).padStart(2, "0");
  const dd = String(d).padStart(2, "0");
  return `${y}-${mm}-${dd}`;
}

function diasEnMes(y: number, m: number): number {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function sumarDias(iso: string, dias: number): string {
  const { y, m, d } = parseIso(iso);
  const dt = new Date(Date.UTC(y, m - 1, d + dias));
  return toIso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

function compararIso(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

function validarRango({ inicio, fin }: RangoFechas): void {
  assertFechaIso(inicio, "de inicio");
  assertFechaIso(fin, "de finalización");
  if (compararIso(fin, inicio) < 0) {
    throw new ErrorRangoFechas(inicio, fin);
  }
}

export function diasInclusivos(inicio: string, fin: string): number {
  validarRango({ inicio, fin });
  const a = parseIso(inicio);
  const b = parseIso(fin);
  const msA = Date.UTC(a.y, a.m - 1, a.d);
  const msB = Date.UTC(b.y, b.m - 1, b.d);
  return Math.floor((msB - msA) / 86400000) + 1;
}

export function anosMesesDias(inicio: string, fin: string): DesgloseTiempo {
  validarRango({ inicio, fin });
  const finInclusivo = sumarDias(fin, 1);
  const i = parseIso(inicio);
  const f = parseIso(finInclusivo);

  let anos = f.y - i.y;
  let meses = f.m - i.m;
  let dias = f.d - i.d;

  if (dias < 0) {
    meses -= 1;
    const mesPrev = f.m - 1 >= 1 ? f.m - 1 : 12;
    const anoPrev = f.m - 1 >= 1 ? f.y : f.y - 1;
    dias += diasEnMes(anoPrev, mesPrev);
  }

  if (meses < 0) {
    anos -= 1;
    meses += 12;
  }

  // Días desde ancla (inicio + anos/meses) con recorte a fin de mes (como EDATE).
  const totalMeses = i.m - 1 + meses;
  const mesAncla = (totalMeses % 12) + 1;
  const anoAncla = i.y + anos + Math.floor(totalMeses / 12);
  const diaAncla = Math.min(i.d, diasEnMes(anoAncla, mesAncla));
  const msAncla = Date.UTC(anoAncla, mesAncla - 1, diaAncla);
  const msFin = Date.UTC(f.y, f.m - 1, f.d);
  const diasRecalc = Math.floor((msFin - msAncla) / 86400000);
  const diasFinal = diasRecalc >= 0 ? diasRecalc : dias;

  return { anos, meses, dias: diasFinal };
}

export function tiempoServido(inicio: string, fin: string): number {
  const { anos, meses, dias } = anosMesesDias(inicio, fin);
  return anos + meses / 12 + dias / 365;
}

export function periodoEnCurso(
  inicio: string,
  fin: string,
): { meses: number; dias: number } {
  const { meses, dias } = anosMesesDias(inicio, fin);
  return { meses, dias };
}

export function inicioPeriodoBono(fin: string): string {
  assertFechaIso(fin, "de finalización");
  const { y, m } = parseIso(fin);
  const ano = m >= 7 ? y : y - 1;
  return `${ano}-07-01`;
}

export function inicioPeriodoAguinaldo(fin: string): string {
  assertFechaIso(fin, "de finalización");
  const { y, m } = parseIso(fin);
  const ano = m >= 12 ? y : y - 1;
  return `${ano}-12-01`;
}
