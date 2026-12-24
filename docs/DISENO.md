# DISENO.md — Guía visual (tomada del prototipo de Figma)

> Los valores marcados con "≈" salen de las capturas y son aproximados. \*\*Reemplázalos por los valores exactos de Figma\*\* (Inspect o Variables) antes de programar `src/theme`.

## 1\. Tokens

**Colores**

|Token|Valor|Uso|
|-|-|-|
|`fondo`|≈ `#F8FAFB`|Fondo de pantalla|
|`tarjeta`|`#FFFFFF`|Tarjetas y campos|
|`borde`|≈ `#DDE5E8`|Bordes de tarjetas y campos|
|`texto`|≈ `#14202B`|Texto principal|
|`textoSuave`|≈ `#5B6B76`|Descripciones, marcadores|
|`primario`|≈ `#17604F`|Botón principal, enlaces, montos|
|`primarioSuave`|≈ `#E8F3EF`|Íconos, "Sabías que...", aviso|
|`error`|≈ `#B3261E`|Bordes y mensajes de error|
|`deshabilitado`|≈ `#E3E8E8`|Botón sin datos suficientes|

**Tipografía:** sans-serif redondeada y legible (confirma la fuente en Figma). Títulos de pantalla 28 a 34 sp en negrita; etiquetas de campo 14 sp en semibold; texto de cuerpo 14 a 16 sp; texto auxiliar y avisos desde 12 sp. Ningún texto baja de 12 sp.

**Espaciado y forma:** margen lateral de pantalla 16 a 20 dp; separación entre tarjetas 12 dp; radio de tarjetas y campos 12 a 16 dp; altura mínima táctil 48 dp.

## 2\. Mapa de navegación

```
Inicio (splash)
└── Menú principal
    ├── Prestaciones ──► Resultado de prestaciones
    │     ├─ Selector de fecha de inicio / fin
    │     ├─ Tipo de terminación
    │     ├─ Últimos 6 salarios
    │     ├─ Jornada (compartida)
    │     ├─ Períodos pendientes (vacaciones)
    │     └─ Teclado numérico del sistema (días y horas)
    ├── Salario Líquido
    ├── Horas Extras
    ├── Sabías que...
    ├── Política de Privacidad
    └── Contacto
```

Todas las pantallas internas llevan: enlace "‹ Menú principal" (o "‹ Prestaciones" en el resultado), botón de compartir arriba a la derecha y banner de anuncio abajo.

## 3\. Inventario de pantallas

|Pantalla|Elementos|Estados a diseñar|
|-|-|-|
|Inicio|Nombre de la app y "Guatemala"; (pendiente: ícono)|Carga breve|
|Menú principal|Título, botón compartir, 4 tarjetas con ícono y flecha ("Sabías que..." en verde suave), aviso legal, "Datos actualizados al año 2026", enlaces Política y Contacto, anuncio|Normal|
|Prestaciones|2 fechas, tipo de terminación, últimos 6 salarios (etiqueta "Total devengado en el mes" y subtítulo de estado), "Salario ordinario mensual" con texto de ayuda, jornada, conceptos con casillas (indemnización, bono 14, aguinaldo, vacaciones, horas extras con cantidad), botón Calcular, anuncio|Vacío, completo, errores, casillas bloqueadas con motivo|
|Prestaciones: bloque de vacaciones|"Días generados en el período en curso" (solo lectura), períodos pendientes, días pendientes de períodos anteriores, días ya gozados del período en curso, "Total de días a pagar" (solo lectura), promedio mensual del último año (opcional, con ayuda)|Normal; aviso cuando los días gozados superan los generados; períodos limitados a los años de servicio|
|Resultado|Desglose de 5 conceptos, fila "Total a Recibir" destacada, aviso del día de terminación y aviso legal debajo del total, anuncio|Con montos, concepto no marcado en `Q. 0.00`|
|Salario Líquido|Salario bruto, bloque Deducciones (IGSS), bloque Ingresos adicionales (bonificación Q. 250.00 con interruptor), botón, tarjeta de total|Vacío, calculado|
|Horas Extras|"Salario ordinario mensual", horas, jornada (compartida con Prestaciones), botón, tarjeta de total|Vacío, calculado|
|Sabías que...|Aviso verde, tarjetas informativas con artículo y fecha (incluye la de bono 14 y aguinaldo sin pagar)|Lista corta y larga|
|Política de Privacidad|Texto desplazable|Texto real pendiente|
|Contacto|Nombre (opcional), correo (opcional), mensaje, botón, nota "se abrirá tu app de correo"|Normal, con errores|

## 4\. Componentes

* **TarjetaMenu:** ícono en cuadro verde suave, título en negrita, flecha. Una descripción de una línea bajo el título (recomendado).
* **CampoMoneda y CampoFecha:** etiqueta arriba, borde fino, marcador `Q 0.00` y `DD / MM / AAAA`, ícono de calendario a la derecha.
* **FilaSelector:** ícono, título, subtítulo de estado ("Sin seleccionar", "Completado") y flecha o chevron.
* **SelectorModal:** tarjeta con título, botón de cerrar (X) y opciones. Para tipo de terminación, cada opción lleva nombre y descripción corta.
* **Casillas de conceptos:** bloqueadas se ven atenuadas y muestran el motivo.
* **BotonPrincipal:** verde oscuro, texto blanco. Deshabilitado en gris solo cuando falten datos.
* **FilaResultado:** concepto a la izquierda, monto en verde a la derecha. La fila de total es más grande.
* **Aviso:** tarjeta verde suave con ícono de información.
* **BloqueVacaciones:** agrupa los campos de vacaciones; las líneas de solo lectura (días generados y total de días) se ven como texto, no como campos editables.
* **InterruptorFila:** fila con texto, monto y interruptor (por ejemplo, bonificación incentivo en Salario Líquido).
* **AdBanner:** contenedor con borde discontinuo en el prototipo. Separado de los botones por al menos 24 dp.

## 5\. Decisiones de implementación

* Calendario real con cambio de mes y año (el del prototipo es de ejemplo y un contrato puede ser de hace años).
* Teclado numérico y menú de compartir del sistema Android en lugar de los personalizados (propuesta aceptada para el prototipo; confirma que el Figma final ya no tiene esos marcos).
* Formato de dinero único: `Q. 12,345.67` en campos y resultados.
* Diseño verificado a 360 dp y 412 dp de ancho; el contenido se desplaza si no cabe.
* Margen lateral mínimo de 16 dp por los bordes curvos del Motorola Edge 50 Pro.

## 6\. Accesibilidad

* Etiquetas de accesibilidad en botones, íconos y campos.
* Contraste suficiente del verde sobre fondo claro y del texto gris.
* Los errores se comunican con texto, no solo con color.

## 7\. Textos clave (copiar tal cual)

* **Etiqueta de los 6 salarios:** "Total devengado en el mes (sueldo, comisiones y horas extras habituales; sin bonificación incentivo ni viáticos)".
* **Ayuda de "Salario ordinario mensual":** "Tu sueldo base mensual más las comisiones regulares. Sin horas extras ni bonificación incentivo. Si no tienes comisiones, escribe tu sueldo."
* **Ayuda del promedio de vacaciones:** "Incluye comisiones y horas extras. Si lo dejas vacío usaremos el promedio de tus 6 salarios."
* **Aviso del día de terminación (en el resultado):** "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior."
* **Aviso de días gozados:** "Indicaste más días gozados de los que has generado en este período. Los días pendientes del período en curso quedan en 0."
* **Aviso legal (menú y resultados):** "Cálculo de referencia, no constituye asesoría legal."

