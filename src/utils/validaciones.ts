export interface PartesFecha {
  anio: number;
  mes: number;
  dia: number;
}

export interface CeldaCalendario {
  iso: string;
  dia: number;
  delMes: boolean;
}

export const NOMBRES_MES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

export const DIAS_SEMANA = ["D", "L", "M", "M", "J", "V", "S"] as const;

export function esBisiesto(anio: number): boolean {
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

export function diasEnMes(anio: number, mes: number): number {
  if (mes < 1 || mes > 12) {
    return 0;
  }
  const dias = [31, esBisiesto(anio) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return dias[mes - 1];
}

export function parseFechaIso(valor: string): PartesFecha | null {
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  if (!coincidencia) {
    return null;
  }
  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  if (mes < 1 || mes > 12 || dia < 1 || dia > diasEnMes(anio, mes)) {
    return null;
  }
  return { anio, mes, dia };
}

export function esFechaIsoValida(valor: string): boolean {
  return parseFechaIso(valor) !== null;
}

export function crearFechaIso(anio: number, mes: number, dia: number): string {
  const mm = String(mes).padStart(2, "0");
  const dd = String(dia).padStart(2, "0");
  return `${String(anio).padStart(4, "0")}-${mm}-${dd}`;
}

export function formatearFecha(iso: string): string {
  const partes = parseFechaIso(iso);
  if (!partes) {
    return "";
  }
  const dd = String(partes.dia).padStart(2, "0");
  const mm = String(partes.mes).padStart(2, "0");
  return `${dd} / ${mm} / ${partes.anio}`;
}

export function compararFechasIso(a: string, b: string): number {
  if (a === b) {
    return 0;
  }
  return a < b ? -1 : 1;
}

export function esFechaAnterior(fecha: string, referencia: string): boolean {
  return compararFechasIso(fecha, referencia) < 0;
}

export function agregarMeses(
  anio: number,
  mes: number,
  delta: number,
): { anio: number; mes: number } {
  const indice = anio * 12 + (mes - 1) + delta;
  const nuevoAnio = Math.floor(indice / 12);
  const nuevoMes = ((indice % 12) + 12) % 12;
  return { anio: nuevoAnio, mes: nuevoMes + 1 };
}

export function formatearMes(anio: number, mes: number): string {
  const nombre = NOMBRES_MES[mes - 1] ?? "";
  return `${nombre} ${anio}`;
}

export function construirMesCalendario(
  anio: number,
  mes: number,
): CeldaCalendario[] {
  const primerDiaSemana = new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay();
  const totalDias = diasEnMes(anio, mes);
  const totalCeldas = Math.ceil((primerDiaSemana + totalDias) / 7) * 7;
  const celdas: CeldaCalendario[] = [];
  const inicio = new Date(Date.UTC(anio, mes - 1, 1 - primerDiaSemana));

  for (let i = 0; i < totalCeldas; i += 1) {
    const fecha = new Date(
      Date.UTC(
        inicio.getUTCFullYear(),
        inicio.getUTCMonth(),
        inicio.getUTCDate() + i,
      ),
    );
    const fechaAnio = fecha.getUTCFullYear();
    const fechaMes = fecha.getUTCMonth() + 1;
    const fechaDia = fecha.getUTCDate();
    celdas.push({
      iso: crearFechaIso(fechaAnio, fechaMes, fechaDia),
      dia: fechaDia,
      delMes: fechaAnio === anio && fechaMes === mes,
    });
  }

  return celdas;
}

export function obtenerHoyIso(): string {
  const hoy = new Date();
  return crearFechaIso(hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate());
}

export function parsearMonto(texto: string): number | null {
  const limpio = texto.trim().replace(/^Q\.?/i, "").replace(/[\s,]/g, "");
  if (limpio === "" || !/^\d+(\.\d+)?$/.test(limpio)) {
    return null;
  }
  const valor = Number(limpio);
  return Number.isFinite(valor) ? valor : null;
}

export function esMontoPositivo(texto: string): boolean {
  const valor = parsearMonto(texto);
  return valor !== null && valor > 0;
}

export function validarCorreo(correo: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim());
}
