# REGLAS\_CALCULO.md (versión 3, unificada)

**Estado: VALIDADO por Rodolfo (diciembre de 2026).** Unifica el documento original, `ACTUALIZACION\_REGLAS.md` (v2) y `ACTUALIZACION\_REGLAS\_v2.1.md`. Es la única fuente de verdad de los cálculos: si una regla cambia, se cambia aquí primero y después en el código.

**Leyenda:** ✅ decisión aceptada. ❓ fuera de la versión 1.

**Respaldo de las pruebas:** los ejemplos salen de `docs/CALCULADORA\_REVISION.xlsx`. Cuando un caso tenga valor en "Total según fuente externa" (MINTRAB u otra fuente validada), ese valor manda.

\---

## 1\. Entradas de la app

|Entrada|Pantalla|Notas|
|-|-|-|
|`fechaInicio`, `fechaFin`|Prestaciones|`fechaFin >= fechaInicio`|
|`tipoTerminacion`|Prestaciones|6 opciones (sección 2)|
|`devengadoMensual\[6]`|Prestaciones|Total devengado en cada uno de los últimos 6 meses|
|`salarioOrdinario`|Prestaciones, Horas Extras|Sueldo base más comisiones regulares|
|`promedioVacaciones`|Prestaciones|Opcional. Promedio mensual del último año (Art. 134)|
|`jornada`|Prestaciones y Horas Extras|`diurna`, `mixta`, `nocturna` (compartida entre ambas pantallas)|
|`conceptos`|Prestaciones|Casillas: indemnización, bono 14, aguinaldo, vacaciones, horas extras|
|`periodosPendientes`|Prestaciones|Períodos completos de vacaciones sin gozar (cada uno vale 15 días hábiles)|
|`diasPendientesAnteriores`|Prestaciones|Días sueltos pendientes de períodos anteriores|
|`diasGozadosEnCurso`|Prestaciones|Días que ya tomó del período en curso|
|`horasExtrasPendientes`|Prestaciones|Cantidad de horas|

### Las tres bases de salario

|Dato|Qué incluye|Lo usan|
|-|-|-|
|`devengadoMensual\[6]`|Todo lo devengado en cada mes: sueldo, comisiones, horas extras habituales y bonos de productividad regulares. **Sin** bonificación incentivo ni viáticos.|Indemnización|
|`salarioOrdinario`|Sueldo base más comisiones regulares (Art. 88). **Sin** horas extras ni bonificación incentivo.|Bono 14, aguinaldo, alícuotas de la indemnización y valor de la hora extra|
|`promedioVacaciones`|Promedio mensual de remuneraciones ordinarias y extraordinarias (comisiones y horas extras incluidas) del último año de servicio, o de todo el tiempo trabajado si lleva menos de un año (Art. 134). Si se deja vacío, se usa el promedio de `devengadoMensual`.|Vacaciones|

Texto de ayuda del campo "Salario ordinario mensual": "Tu sueldo base mensual más las comisiones regulares. Sin horas extras ni bonificación incentivo. Si no tienes comisiones, escribe tu sueldo."

✅ Empresas agrícolas o ganaderas (el Art. 134 usa 3 meses): fuera de la versión 1.

### Conteo de fechas

* ✅ El día de la terminación cuenta como trabajado: `fechaFinInclusiva = fechaFin + 1 día`.
* `diasInclusivos(a, b) = b - a + 1`.
* Año base: 365 días.

\---

## 2\. Qué conceptos aplican según el tipo de terminación

|Tipo de terminación|Indemnización|Bono 14|Aguinaldo|Vacaciones|Notas|
|-|-|-|-|-|-|
|Mutuo consentimiento|Solo si se pactó|Sí|Sí|Sí|La casilla queda habilitada con aviso: "solo si lo pactaron por escrito".|
|Despido directo con causa justa (Art. 77)|No|Sí|Sí|Sí||
|Despido directo sin causa justa (Art. 82)|Sí|Sí|Sí|Sí||
|Despido indirecto o renuncia con causa justa (Art. 79)|Sí (igual que injustificado)|Sí|Sí|Sí||
|Renuncia voluntaria|No (salvo pacto o plan de retiro)|Sí|Sí|Sí||
|Causas externas o legales|Depende de la causa|Sí|Sí|Sí|Casilla habilitada con aviso: "consulte a un profesional".|

**Reglas generales**

* ✅ Bono 14, aguinaldo y vacaciones proporcionales se pagan al terminar el contrato, sin importar la causa.
* ✅ La indemnización aplica a contratos por tiempo indefinido que terminan después del período de prueba (60 días). Si se trabajó menos, indemnización = 0 con aviso.
* Si el tipo no admite indemnización, la app **desmarca y bloquea** la casilla y muestra el motivo. En los tipos "depende", la casilla queda habilitada y es el usuario quien decide.

\---

## 3\. Fórmulas por concepto

### 3.0 Tiempo servido (años, meses y días)

Con `fin' = fechaFin + 1 día`:

1. `años` = años completos entre `fechaInicio` y `fin'`.
2. `meses` = meses completos restantes.
3. `dias` = días restantes, contados desde `fechaInicio + años y meses` (con recorte a fin de mes, como `EDATE`).
4. `tiempo = años + meses/12 + dias/365`.

Ejemplos: 2023-03-01 a 2026-10-31 = 3 años, 8 meses, 0 días. 2022-05-16 a 2026-09-30 = 4 años, 4 meses, 15 días.

### 3.1 Indemnización (Art. 82, con Art. 4 del Decreto 42-92 y Art. 9 del Decreto 76-78)

```
promedio6 = promedio de devengadoMensual\[1..6]
ventajas  = 2 × (salarioOrdinario / 12)    // 1/12 de aguinaldo + 1/12 de bono 14
base      = promedio6 + ventajas
indemnizacion = ROUND(base × tiempo, 2)    // un solo redondeo

// Desglose informativo (no se redondea antes del total):
lineaBase      = ROUND(promedio6 × tiempo, 2)
lineaBono14    = ROUND(salarioOrdinario / 12 × tiempo, 2)
lineaAguinaldo = indemnizacion − lineaBase − lineaBono14   // absorbe el centavo de ajuste
```

* ✅ Los decretos ordenan tomar en cuenta el aguinaldo y el bono 14 en la proporción de 6 meses (o del tiempo trabajado si es menor). El factor equivale a 1/12 de cada uno.
* ✅ Las comisiones regulares suben el promedio y generan alícuota. Las horas extras habituales suben el promedio pero **no** generan alícuota.
* Parámetro `incluirVentajasEnIndemnizacion = true`. Con `false`, `ventajas = 0`.
* Si la indemnización no aplica (tipo de terminación o período de prueba), todo vale 0.

|Caso|promedio6|salarioOrdinario|base mensual|1 año|
|-|-|-|-|-|
|Sin comisiones|4,000.00|4,000.00|4,666.67|4,666.67|
|Sueldo 4,000 + comisiones 1,000|5,000.00|5,000.00|5,833.33|5,833.33|
|Sueldo 4,000 + horas extras habituales 300|4,300.00|4,000.00|4,966.67|4,966.67|

Con salario fijo de 4,000 y 3 años y 8 meses: base 14,666.67, bono 1,222.22, aguinaldo 1,222.22, total **17,111.11**.
Cuando no hay horas extras, la fórmula equivale a `promedio × 14/12`.

### 3.2 Bono 14 (Decreto 42-92)

```
inicioBono = 1 de julio más reciente <= fechaFin
diasBono   = MIN(fechaFin − MAX(inicioBono, fechaInicio) + 1, 365)
bono14     = ROUND(salarioOrdinario × diasBono / 365, 2)
```

* Período: 1 de julio al 30 de junio. Al terminar el contrato se paga la parte proporcional entre el 1 de julio inmediato anterior y la fecha de terminación ✅.
* El tope de 365 evita pagar más de un salario cuando el período tiene 366 días (años bisiestos).
* No entran en la base: bonificación incentivo, horas extras ni otros pagos extraordinarios.
* Se supone que el bono 14 del período anterior ya fue pagado en julio.
* Ejemplo: despido el 1 de agosto con salario ordinario de 4,000: del 1 de julio al 1 de agosto son 32 días, 4000 × 32 / 365 = **350.68**.

### 3.3 Aguinaldo (Decreto 76-78)

```
inicioAguinaldo = 1 de diciembre más reciente <= fechaFin
diasAguinaldo   = MIN(fechaFin − MAX(inicioAguinaldo, fechaInicio) + 1, 365)
aguinaldo       = ROUND(salarioOrdinario × diasAguinaldo / 365, 2)
```

* Período: 1 de diciembre al 30 de noviembre ✅.
* Mismas exclusiones que el bono 14 y el mismo tope de 365 días.

### 3.4 Vacaciones (Código de Trabajo, Arts. 130, 133 y 134)

**Lo que calcula solo la app** (con `fin' = fechaFin + 1 día`):

1. `añosCompletos` entre `fechaInicio` y `fin'`.
2. `mesesEnCurso` y `diasEnCurso`: meses completos y días restantes del período posterior al último aniversario (son los `meses` y `dias` de la sección 3.0).
3. `generadosEnCurso = 1.25 × mesesEnCurso + (1.25 / 30) × diasEnCurso`.

El 1.25 sale de 15 días hábiles al año ÷ 12 meses. Ejemplos: 3 meses trabajados dan 3.75 días; un período completo da 15 días.

**Lo que ingresa el usuario**

|Campo|Significado|Validación|
|-|-|-|
|`periodosPendientes`|Períodos completos de 15 días que nunca gozó|0 a min(5, añosCompletos)|
|`diasPendientesAnteriores`|Días sueltos pendientes de períodos anteriores (por ejemplo, tomó 10 de 15 y le faltan 5)|Número mayor o igual a 0|
|`diasGozadosEnCurso`|Días que ya tomó del período en curso|Número mayor o igual a 0. Si supera los generados, la app avisa pero no bloquea|

**Fórmula**

```
pendientesEnCurso = max(0, generadosEnCurso − diasGozadosEnCurso)
totalDias    = periodosPendientes × 15 + diasPendientesAnteriores + pendientesEnCurso
valorDia     = promedioVacaciones / 30           // sin redondear
vacaciones   = ROUND(totalDias × valorDia, 2)    // un solo redondeo
// Desglose informativo:
pagoPeriodos = ROUND(periodosPendientes × 15 × valorDia, 2)
pagoDias     = vacaciones − pagoPeriodos
```

No se redondean los días ni el valor diario. La pantalla muestra "Días generados en el período en curso" y "Total de días a pagar".

|Caso|generadosEnCurso|totalDias|promedioVacaciones|Resultado|
|-|-|-|-|-|
|2023-03-01 a 2026-10-31, sin gozados|10.00|10.00|4,500|1,500.00|
|Mismo caso, gozó 3 días|10.00|7.00|4,500|1,050.00|
|1 período + 5 días anteriores + 10 en curso|10.00|30.00|4,500|4,500.00|
|2022-05-16 a 2026-09-30|5.625|5.625|4,000|750.00|
|15 días pendientes|n/a|15.00|4,500|2,250.00|

### 3.5 Horas extras (Art. 121)

```
valorHoraOrdinaria = salarioOrdinario / 30 / horasJornada    // 8, 7 o 6
valorHoraExtra     = valorHoraOrdinaria × 1.5
horasExtras        = ROUND(horas × valorHoraExtra, 2)
```

La jornada mixta y la nocturna pagan más por hora porque la jornada ordinaria es más corta (divisor 7 y 6). Valor de la hora extra con 4,000:

|Jornada|Divisor|Valor por hora extra|7 horas|
|-|-|-|-|
|Diurna|8|25.00|175.00|
|Mixta|7|28.57|200.00|
|Nocturna|6|33.33|233.33|

El recargo es 50% en todas las jornadas. ❓ Fuera de la versión 1: domingos y feriados (2×) y tope de 12 horas diarias.

### 3.6 Salario líquido

```
igss           = ROUND(salarioBruto × 0.0483, 2)     // si se marca "descontar IGSS"
bonificacion   = 250                                  // si se activa el interruptor
salarioLiquido = salarioBruto − igss + bonificacion
```

* ✅ Cuota laboral del IGSS: 4.83%. Base: salario ordinario (más horas extras si el usuario las suma); no incluye la bonificación incentivo.
* ✅ La bonificación incentivo (Q. 250.00, Decretos 78-89 y 37-2001) no paga IGSS ni entra en la base de ninguna prestación.
* En la liquidación, bono 14, aguinaldo, indemnización y compensación de vacaciones no pagan IGSS.
* Ejemplo: salario de 4,000 con IGSS y bonificación: IGSS 193.20, líquido **4,056.80**.
* ISR: fuera de la versión 1.

\---

## 4\. Parámetros (`src/config/parametros.ts`)

```ts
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
```

Revisa estos valores cada enero (salario mínimo, IGSS, bonificación y la fecha "Datos actualizados al año").

## 5\. Redondeo

* Cada concepto (indemnización, bono 14, aguinaldo, vacaciones y horas extras) se calcula con precisión completa y se redondea **una sola vez** a 2 decimales.
* El total a recibir es la suma de los cinco conceptos ya redondeados.
* Los desgloses internos son informativos: la última línea absorbe el ajuste de centavos para que sumen el total del concepto.
* Por qué no se redondea cada línea: con salario de 4,000 y un año, redondear por línea daría 4,666.66 en lugar de 4,666.67 (4,000 × 14/12).
* Formato en pantalla: `Q. 12,345.67`.

## 6\. Avisos en pantalla

* **Resultado de prestaciones:** "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior."
* **Vacaciones, días gozados mayores que los generados:** "Indicaste más días gozados de los que has generado en este período. Los días pendientes del período en curso quedan en 0." No bloquea.
* **Indemnización bloqueada:** motivo según el tipo de terminación o el período de prueba.
* **Todas las pantallas de resultado:** "Cálculo de referencia, no constituye asesoría legal."

## 7\. Para "Sabías que..." (no entra en el cálculo)

Bono 14 y aguinaldo de años anteriores sin pagar **no se calculan en la app**. Texto sugerido:

> Si el empleador no te pagó el bono 14 o el aguinaldo de un año, debe pagártelos junto con la indemnización y las demás prestaciones.

Cita el artículo exacto y la fecha de revisión antes de publicarlo.

## 8\. Fuera de la versión 1

* Contratos a plazo fijo o por obra, trabajadores agrícolas, ganaderos o de casa particular.
* Preaviso, pactos colectivos, planes de retiro e indemnización universal.
* Domingos y feriados, tope de horas extras diarias, ISR, y reclamos por daños y perjuicios.
* Mínimo de 150 días laborados para generar derecho a aguinaldo o vacaciones: no se valida.
* Bono 14 y aguinaldo de años anteriores sin pagar (solo texto informativo).

## 9\. Decisiones aceptadas por Rodolfo

1. Indemnización con aguinaldo y bono 14 proporcionales (factor 1/12 de cada uno sobre el salario ordinario).
2. El día de la terminación cuenta como trabajado, con aviso en el resultado.
3. Valor del día de vacaciones = promedio ÷ 30. Las vacaciones se calculan solas a 1.25 días por mes.
4. Tope de 5 períodos de vacaciones reclamables.
5. Período de prueba de 60 días.
6. Mutuo consentimiento y causas externas: la indemnización solo se calcula si el usuario la marca.
7. Las comisiones regulares forman parte del salario ordinario (indemnización, bono 14 y aguinaldo). Las horas extras habituales entran en el promedio de indemnización pero no generan alícuota.
8. Bono 14 y aguinaldo con tope de 365 días.
9. Días gozados mayores que los generados: se permite con aviso.
10. Redondeo único por concepto.

## 10\. Fuentes consultadas

Las fuentes son mayormente secundarias. El texto oficial manda.

* Código de Trabajo (Decreto 1441): Arts. 77, 79, 81, 82, 88, 121, 130, 133 y 134.
* Decreto 42-92 (Bono 14), Art. 4 y texto de la ley: https://mcd.gob.gt/wp-content/uploads/2013/07/bono-14-decreto-42-92.pdf
* Decreto 76-78 (Aguinaldo), Art. 9.
* Decretos 78-89 y 37-2001 (bonificación incentivo) y Ley Orgánica del IGSS (Decreto 295).
* Artículos de Prensa Libre, La Hora y AGN sobre bono 14, aguinaldo, indemnización y liquidación.
* Guías de FiniquitoJusto, LivingInGuatemala y TopTrabajos sobre indemnización, vacaciones, horas extras e IGSS.
* Texto del Art. 134 y los artículos de los decretos aportados por Rodolfo.

