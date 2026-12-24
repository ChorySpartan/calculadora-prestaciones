# PROMPTS_v2.md — Secuencia de pedidos (actualizada)

Reemplaza a `PROMPTS.md`. Sigue `REGLAS_CALCULO.md` (versión 3, unificada) y los cálculos del Excel `CALCULADORA_REVISION.xlsx`.

**Cómo usarlo:** copia un prompt por vez, pega la salida en tu proyecto, corre las pruebas y haz un commit. Pasa al siguiente solo con todo en verde.

**Adjunta siempre:** `CONTEXTO.md`. Para P01 a P10 agrega también `REGLAS_CALCULO.md` y `CALCULADORA_REVISION.xlsx`. Para P11 a P17 agrega la captura de Figma de la pantalla y `docs/DISENO.md`.

**Nota:** en este proyecto el "backend" es la carpeta `src/domain`. Son funciones de TypeScript que corren dentro de la app, sin servidor.

**Valores de las pruebas:** los montos de los ejemplos salen del Excel de revisión. Antes de fijarlos como pruebas definitivas, contrástalos con una fuente externa (MINTRAB). Si un valor cambia, se corrige primero la regla y luego la prueba.

---

## P00 — Proyecto base

**Pide:** crear el proyecto Expo con TypeScript estricto y Expo Router, ESLint, Prettier y Jest, con la estructura de carpetas del árbol.
**Archivos:** `package.json`, `app.json`, `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `jest.config.js`, `app/_layout.tsx` (vacío).
**Aceptación**
- `npx expo start` abre la app sin errores.
- `npm run lint`, `npm run typecheck` y `npm test` existen y pasan.

## P01 — Tipos y fechas

**Archivos:** `src/domain/tipos.ts`, `src/domain/fechas.ts`, `__tests__/domain/fechas.test.ts`
**Pide:** tipos del dominio y estas funciones, con fechas como cadenas `AAAA-MM-DD` y sin leer la fecha del sistema:
- `diasInclusivos(a, b)`: `b - a + 1`.
- `anosMesesDias(inicio, fin)`: usa `fin + 1 día` (el día de la terminación cuenta). Devuelve años completos, meses completos restantes y días restantes (los días se calculan desde `inicio + años y meses`, con recorte a fin de mes como `EDATE`).
- `tiempoServido(inicio, fin)` = `años + meses/12 + días/365`.
- `periodoEnCurso(inicio, fin)`: meses y días del período posterior al último aniversario (son los mismos meses y días de `anosMesesDias`).
- `inicioPeriodoBono(fin)`: 1 de julio más reciente anterior o igual a `fin`.
- `inicioPeriodoAguinaldo(fin)`: 1 de diciembre más reciente anterior o igual a `fin`.
- Validación de rango: error tipado si `fin < inicio`.

**Aceptación (pruebas)**
- 2023-03-01 a 2026-10-31 = 3 años, 8 meses, 0 días.
- 2022-05-16 a 2026-09-30 = 4 años, 4 meses, 15 días.
- 2025-02-10 a 2026-12-15 = 1 año, 10 meses, 6 días.
- 2022-01-10 a 2026-06-30 = 4 años, 5 meses, 21 días.
- 2020-04-01 a 2026-11-20 = 6 años, 7 meses, 20 días.
- Años bisiestos, cambio de año y fin de mes (por ejemplo, ingreso un 31).
- `inicioPeriodoBono('2026-06-30') = 2025-07-01` y `inicioPeriodoBono('2026-07-01') = 2026-07-01`.
- `inicioPeriodoAguinaldo('2026-11-30') = 2025-12-01` y `inicioPeriodoAguinaldo('2026-12-01') = 2026-12-01`.

## P02 — Parámetros y jornada

**Archivos:** `src/config/parametros.ts`, `src/domain/jornada.ts`, pruebas.
**Pide:** el objeto `PARAMETROS` y `horasDeJornada(jornada)`:
```ts
diasBaseAnio: 365, diasBaseMes: 30, vacacionesPorPeriodo: 15,
vacacionesPorMes: 15/12, recargoHoraExtra: 1.5, igssLaboral: 0.0483,
bonificacionIncentivo: 250, incluirVentajasEnIndemnizacion: true,
periodoPruebaDias: 60, maxPeriodosVacaciones: 5,
horasJornada: { diurna: 8, mixta: 7, nocturna: 6 }
```
**Aceptación:** ningún valor legal escrito fuera de `parametros.ts`; `horasDeJornada` devuelve 8, 7 y 6.

## P03 — Reglas por tipo de terminación

**Archivos:** `src/domain/reglasTerminacion.ts`, pruebas.
**Pide:** `reglaIndemnizacion(tipo)` que devuelva `'si' | 'no' | 'criterio'` y un motivo en texto, y `aplicaIndemnizacion(tipo, diasTotales, forzar)`.
- `despido_injustificado` y `despido_indirecto`: sí.
- `despido_justificado` y `renuncia_voluntaria`: no.
- `mutuo_consentimiento` y `causas_externas`: criterio (solo si `forzar` es verdadero).
- Si `diasTotales` es menor al período de prueba, siempre no, con motivo.

**Aceptación:** reproduce la tabla de `Parametros` del Excel; bono 14, aguinaldo y vacaciones aplican en todos los tipos.

## P04 — Indemnización

**Archivos:** `src/domain/indemnizacion.ts`, pruebas.
**Pide:** `calcularIndemnizacion({ devengado: number[6], salarioOrdinario, tiempo, aplica })`:
- `total = ROUND((promedio(devengado) + 2 × salarioOrdinario / 12) × tiempo, 2)` (un solo redondeo).
- Desglose informativo: `base = ROUND(promedio × tiempo, 2)`, `bono14 = ROUND(salarioOrdinario / 12 × tiempo, 2)` y `aguinaldo = total − base − bono14` (absorbe el centavo de ajuste).

Con `incluirVentajasEnIndemnizacion = false`, las alícuotas valen 0. Si `aplica` es falso, todo vale 0.
**Aceptación (pruebas)**
- Salario fijo de 4,000, 3 años y 8 meses: base 14,666.67, bono 1,222.22, aguinaldo 1,222.22, total 17,111.11.
- Salario fijo de 4,000, 1 año exacto: total 4,666.67 (base 4,000.00, bono 333.33, aguinaldo 333.34).
- Con comisiones (promedio 5,000 y ordinario 5,000), 3 años y 8 meses: total 21,388.89.
- Con horas extras habituales (promedio 4,300 y ordinario 4,000): total 18,211.11.
- Salario de 6,000, 5 años y 3 meses: total 36,750.00.
- Caso dentro del período de prueba: todo en 0.

## P05 — Bono 14

**Archivos:** `src/domain/bono14.ts`, pruebas.
**Pide:** `calcularBono14({ salarioOrdinario, inicio, fin })`: `ROUND(salarioOrdinario × MIN(días, 365) / 365, 2)`, con `días = fin - MAX(inicioPeriodoBono, inicio) + 1`.
**Aceptación (pruebas)**
- Un año completo da exactamente el salario ordinario (fin el 30 de junio, salario 4,200: 4,200.00).
- Despido el 1 de agosto con 4,000: 32 días, 350.68.
- Ingreso 2026-07-15 y fin 2026-09-15, salario 3,000: 517.81.
- Fin 2026-10-31, ingreso anterior, salario 4,000: 1,347.95.
- Período de 366 días: se limita a 365.

## P06 — Aguinaldo

**Archivos:** `src/domain/aguinaldo.ts`, pruebas.
**Pide:** `calcularAguinaldo(...)` igual que el bono 14, con `inicioPeriodoAguinaldo`.
**Aceptación (pruebas)**
- Fin 2026-10-31 con salario 4,000: 3,671.23.
- Fin 2026-12-15, ingreso 2025-02-10, salario 4,000: 164.38.
- Fin 2026-12-01, salario 4,200: 11.51.
- Un año completo (fin el 30 de noviembre): salario completo.
- Período de 366 días: se limita a 365.

## P07 — Vacaciones

**Archivos:** `src/domain/vacaciones.ts`, pruebas.
**Pide:** `calcularVacaciones({ meses, dias, periodosPendientes, diasAnteriores, diasGozadosEnCurso, promedio, anosCompletos })`:
- `generadosEnCurso = 1.25 × meses + 1.25 / 30 × dias`
- `pendientesEnCurso = max(0, generadosEnCurso − diasGozadosEnCurso)`
- `valorDia = promedio / 30` (sin redondear)
- `total = ROUND((periodosPendientes × 15 + diasAnteriores + pendientesEnCurso) × valorDia, 2)` (un solo redondeo)
- Desglose informativo: `pagoPeriodos = ROUND(periodosPendientes × 15 × valorDia, 2)` y `pagoDias = total − pagoPeriodos`

Devuelve también `generadosEnCurso` y `totalDias`, para mostrarlos en pantalla. Si no se da promedio de vacaciones, el llamador usa el promedio de los 6 meses.
**Aceptación (pruebas)**
- 8 meses, 0 días, 0 gozados, promedio 4,000: 10 días, 1,333.33.
- Igual con 3 gozados: 7 días, 933.33.
- 6 años, 7 meses y 20 días, 2 períodos, 7 días anteriores, 0 gozados, promedio 4,000: 6,211.11.
- 2 años, 2 meses y 22 días, 3 días anteriores, 6 gozados, promedio 4,500: 450.00 (los gozados superan los 3.42 generados: los pendientes quedan en 0 y la función devuelve un aviso, sin error).
- 15 días con promedio 4,500: 2,250.00; 19 días con 4,000: 2,533.33.
- Valida `periodosPendientes ≤ min(5, anosCompletos)` con error tipado.

## P08 — Horas extras

**Archivos:** `src/domain/horasExtras.ts`, pruebas.
**Pide:** `calcularHorasExtras({ salarioOrdinario, horas, jornada })`: `ROUND(horas × salarioOrdinario / 30 / horasJornada × 1.5, 2)`.
**Aceptación (pruebas)**
- Salario 4,000 y 7 horas: 175.00 (diurna), 200.00 (mixta), 233.33 (nocturna).
- 12 horas nocturnas con 4,000: 400.00.
- 5 horas mixtas con 4,800: 171.43.
- La jornada mixta y la nocturna pagan más por hora que la diurna.

## P09 — Salario líquido

**Archivos:** `src/domain/salarioLiquido.ts`, pruebas.
**Pide:** `calcularSalarioLiquido({ bruto, descontarIgss, bonificacion })`: IGSS = `ROUND(bruto × 0.0483, 2)`; bonificación fija de 250; líquido = `bruto − IGSS + bonificación`.
**Aceptación:** con 4,000, IGSS y bonificación: IGSS 193.20 y líquido 4,056.80. Sin IGSS no descuenta; la bonificación no entra en la base del IGSS.

## P10 — Orquestador y casos

**Archivos:** `src/domain/prestaciones.ts`, `scripts/casosAJson.*`, `__tests__/fixtures/casos.json`, `__tests__/domain/casos.test.ts`
**Pide:** `calcularPrestaciones(entrada)` que junte todo y devuelva indemnización (con sus tres líneas), bono 14, aguinaldo, vacaciones (períodos y días), horas extras y `total`. Respeta las casillas "incluir". Un script que convierta la hoja `Casos` de `CALCULADORA_REVISION.xlsx` en `casos.json`, y una prueba que recorra todos los casos.
**Aceptación**
- Los 15 casos coinciden con el total de la hoja, con tolerancia de 0.01.
- Ejemplo cargado en la hoja Calculadora: total 23,238.62.
- Si el caso tiene valor en "Total según fuente externa", la prueba lo usa como valor esperado.
- Un concepto no incluido devuelve 0; el total es la suma de las líneas redondeadas.

## P11 — Tema, utilidades y componentes base

**Archivos:** `src/theme/*`, `src/utils/formatoMoneda.ts`, `src/utils/validaciones.ts`, `src/components/*` (TarjetaMenu, CampoMoneda, CampoFecha, SelectorModal, FilaResultado, BotonPrincipal, Aviso)
**Aceptación:** `formatoMoneda(12345.6) = "Q 12,345.60"`; componentes de al menos 48 dp; texto de 12 sp o más; valores de `docs/DISENO.md`. El campo de fecha usa un calendario con cambio de mes y año.

## P12 — Menú principal y navegación

**Archivos:** `app/_layout.tsx`, `app/index.tsx`, `src/state/JornadaContext.tsx`
**Aceptación:** menú con 4 tarjetas, aviso legal, "Datos actualizados al año 2026" y enlaces a Política y Contacto; la jornada elegida en una pantalla aparece en la otra.

## P13 — Prestaciones y resultado

**Archivos:** `app/prestaciones/index.tsx`, `app/prestaciones/resultado.tsx`
**Campos:** fecha de inicio y de finalización, tipo de terminación, últimos 6 salarios ("Total devengado en el mes, incluyendo comisiones y horas extras habituales"), salario ordinario mensual, jornada, y casillas de conceptos.
**Bloque de vacaciones:**
- "Días generados en el período en curso" (calculado, solo lectura).
- Períodos pendientes (0 a `min(5, años completos)`).
- Días pendientes de períodos anteriores.
- Días ya gozados del período en curso.
- "Total de días a pagar" (calculado).
- Promedio mensual del último año (opcional).

**Aceptación**
- "Calcular Prestaciones" se activa solo con datos válidos; errores claros para fecha final anterior, campos vacíos y períodos sobre el máximo.
- La casilla de indemnización se bloquea con el motivo de `reglasTerminacion`.
- Si los días gozados superan los generados, muestra el aviso "Indicaste más días gozados de los que has generado en este período. Los días pendientes del período en curso quedan en 0." sin bloquear.
- El resultado muestra los conceptos y "Total a Recibir", con el aviso: "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior."

## P14 — Salario Líquido y Horas Extras

**Archivos:** `app/salario-liquido.tsx`, `app/horas-extras.tsx`
**Aceptación:** Salario Líquido con bloque de deducciones (IGSS) e "Ingresos adicionales" con interruptor de bonificación, y total en la misma pantalla. Horas Extras con "Salario ordinario mensual", horas, jornada compartida y total.

## P15 — Sabías que, Política y Contacto

**Archivos:** `src/content/sabiasQue.ts`, `app/sabias-que.tsx`, `app/politica-privacidad.tsx`, `app/contacto.tsx`
**Aceptación**
- Cada tarjeta de "Sabías que..." cita el artículo y la fecha de revisión.
- Incluye una tarjeta que diga que, si el empleador no pagó el bono 14 o el aguinaldo de un año, debe pagarlos junto con la indemnización y las demás prestaciones (con artículo verificado).
- Contacto abre el correo con asunto y mensaje (parte de `ContactScreen.jsx`).
- La política se muestra desde un archivo de texto.

## P16 — Anuncios

**Archivos:** `src/ads/AdBanner.tsx`, `src/ads/adConfig.ts`
**Aceptación:** IDs de prueba en desarrollo; banner fijo abajo con espacio respecto a los botones; falla en silencio sin conexión.

## P17 — Compartir y pulido

**Archivos:** `src/utils/compartir.ts` y ajustes por pantalla.
**Aceptación:** usa el menú de compartir del sistema; etiquetas de accesibilidad; probada a 360 dp y a 412 dp.

## P18 — CI, compilación y publicación

**Archivos:** `.github/workflows/ci.yml`, `eas.json`, ajustes de `app.json`, completar `docs/PLAY_STORE.md`
**Aceptación:** el flujo corre lint, tipos y pruebas en cada cambio; se genera un AAB firmado con EAS; lista de Play Store completa.

---

## Plantilla para pedir un archivo nuevo

```
Contexto: adjunto CONTEXTO.md [y las reglas y el Excel de revisión].
Pedido: [archivo y objetivo].
Reglas: sigue las convenciones de CONTEXTO.md; no inventes reglas legales.
Entrega: código completo del archivo, pruebas, criterios de aceptación cumplidos
y la lista de supuestos que hiciste.
```
