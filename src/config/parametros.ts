export const PARAMETROS = {
  anio: 2026,
  diasBaseAnio: 365,
  diasBaseMes: 30,
  vacacionesPorPeriodo: 15,
  vacacionesPorMes: 15 / 12,
  recargoHoraExtra: 1.5,
  igssLaboral: 0.0483,
  bonificacionIncentivo: 250,
  incluirVentajasEnIndemnizacion: true,
  periodoPruebaDias: 60,
  maxPeriodosVacaciones: 5,
  horasJornada: { diurna: 8, mixta: 7, nocturna: 6 },
} as const;
