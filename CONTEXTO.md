# CONTEXTO.md — Calculadora de Prestaciones (Guatemala)

> Cárgalo siempre al inicio de una sesión de trabajo. Si algo de aquí contradice un prompt, avísame antes de continuar.

## 1\. Qué es

App Android, gratuita y con anuncios, que calcula la liquidación laboral en Guatemala: indemnización, bono 14, aguinaldo, vacaciones y horas extras, además de salario líquido. Todo el cálculo ocurre en el teléfono. No hay cuentas, servidor ni base de datos.

* **Público:** trabajadores guatemaltecos que preguntan en grupos "cuánto me toca de liquidación".
* **Plataforma inicial:** Android. iOS más adelante, con el mismo código.
* **Monetización:** banner de AdMob en la parte baja de cada pantalla. Sin compras dentro de la app en la v1.
* **Nombre:** provisional, "Calculadora de Prestaciones". Nombre de marca pendiente.
* **Autor:** Rodolfo. El código lo genera la IA a partir de sus pedidos y él lo revisa y prueba.

## 2\. Stack

* Expo (React Native) con TypeScript estricto y Expo Router.
* Pruebas con Jest. ESLint y Prettier. GitHub Actions para lint, tipos y pruebas.
* Anuncios con `react-native-google-mobile-ads`. Compilación con EAS Build.
* Sin dependencias de servidor. Sin analítica en la v1.
* Node.js (versión LTS) solo como herramienta de desarrollo (npm, Expo, Jest, EAS). No hay servidor: la lógica de cálculo vive en `src/domain` y corre dentro de la app.

## 3\. Alcance de la v1

**Dentro**

* Menú principal con 4 opciones: Prestaciones, Salario Líquido, Horas Extras, Sabías que...
* Pantalla de Prestaciones con selectores (fechas, tipo de terminación, 6 salarios, jornada, períodos y días de vacaciones, horas extras) y pantalla de resultado con total a recibir.
* Pantallas de Salario Líquido, Horas Extras, Sabías que..., Política de Privacidad y Contacto.
* Botón de compartir la app y banner de anuncio en todas las pantallas.
* Cálculo automático de vacaciones a 1.25 días por mes, con campos para períodos pendientes, días pendientes de períodos anteriores y días ya gozados del período en curso.
* Tres bases de salario: lo devengado en los últimos 6 meses (indemnización), el salario ordinario mensual (bono 14, aguinaldo, alícuotas de la indemnización y hora extra) y el promedio del último año (vacaciones, Art. 134).

**Fuera (versiones futuras)**

* ISR, préstamos, preaviso, domingos y feriados, contratos especiales.
* Idiomas distintos al español, modo oscuro, cuentas y sincronización.
* Calcular bono 14 y aguinaldo de años anteriores sin pagar (solo se explican en "Sabías que...").
* Mostrar cómo se calculó cada concepto (decisión de Rodolfo: no se incluye).

## 4\. Decisiones ya tomadas

* Prototipo de Figma terminado, con marco Motorola Edge 50 Pro. Diseño responsivo: se verifica también a 360 dp de ancho.
* El resultado de Prestaciones va en una pantalla aparte para evitar scroll largo. Incluye fila "Total a Recibir".
* La jornada seleccionada se **comparte** entre Prestaciones y Horas Extras.
* Los resultados se muestran con formato `Q. 12,345.67`.
* El anuncio va abajo, con espacio generoso respecto a botones, para evitar toques accidentales (política de AdMob).
* Contacto: el botón abre la app de correo del usuario con el mensaje ya redactado, sin servidor.
* Teclado numérico y menú de compartir: se usan los del sistema Android (propuesta aceptada para el prototipo; confirma que el Figma final ya no tiene los paneles propios).
* Cualquier regla legal vive en `docs/REGLAS\\\_CALCULO.md` (versión 3, unificada y validada por Rodolfo).
* El día de la terminación cuenta como día trabajado. El resultado muestra el aviso: "Este cálculo incluye el día de la terminación como día trabajado. Si ese día no laboraste, usa como fecha final el día anterior."
* Indemnización: promedio de todo lo devengado en los últimos 6 meses (comisiones incluidas) más la parte proporcional de aguinaldo y bono 14 (Art. 4 Decreto 42-92 y Art. 9 Decreto 76-78).
* Bono 14 y aguinaldo usan el salario ordinario mensual (sueldo base más comisiones regulares, sin horas extras ni bonificación incentivo), con tope de 365 días.
* Las vacaciones se calculan a 1.25 días por mes; si los días gozados superan los generados, se avisa pero no se bloquea.
* Redondeo: cada concepto se calcula con precisión completa y se redondea una sola vez a 2 decimales; el total suma los conceptos redondeados.

## 5\. Glosario

* **Prestaciones:** conjunto de pagos que corresponden al terminar un contrato.
* **Indemnización:** pago por despido injustificado o despido indirecto (Art. 82 del Código de Trabajo).
* **Bono 14:** bonificación anual, período del 1 de julio al 30 de junio.
* **Aguinaldo:** bonificación anual, período del 1 de diciembre al 30 de noviembre.
* **Período de vacaciones:** año de servicio que genera 15 días hábiles pagados.
* **Jornada:** diurna (8 h), mixta (7 h) o nocturna (6 h).
* **Devengado mensual:** todo lo ganado en un mes (sueldo, comisiones y horas extras habituales). Sin bonificación incentivo ni viáticos. Con los últimos 6 se calcula el promedio de la indemnización.
* **Salario ordinario mensual:** sueldo base más comisiones regulares, sin horas extras ni bonificación incentivo.
* **Promedio de vacaciones:** promedio mensual de remuneraciones ordinarias y extraordinarias del último año (Art. 134). Si no se indica, se usa el promedio de los 6 meses.
* **Bonificación incentivo:** Q250 mensuales, no sujeta a IGSS ni a la base de prestaciones.

## 6\. Convenciones de código

* Nombres de dominio en español (`calcularIndemnizacion`, `tipoTerminacion`); nombres de infraestructura en inglés cuando sean estándar.
* La lógica de cálculo vive en `src/domain` como **funciones puras**, sin React ni acceso a fechas del sistema (la fecha se recibe como parámetro).
* Fechas en formato `AAAA-MM-DD` (cadenas ISO) dentro del dominio; se muestran como `DD / MM / AAAA`.
* Un parámetro legal nunca se escribe "a mano" en una fórmula: se lee de `src/config/parametros.ts`.
* Textos visibles en un solo archivo (`src/content`) para poder traducirlos después.
* Todo componente interactivo mide al menos 48 dp de alto y ningún texto baja de 12 sp.
* Nunca se redondea antes de tiempo: un concepto se calcula con precisión completa y se redondea una sola vez a 2 decimales. Los desgloses internos son informativos.

## 7\. Cómo trabajar con la IA en este proyecto

1. Un archivo por pedido, siguiendo el árbol y el orden de `PROMPTS.md`.
2. Cada entrega incluye criterios de aceptación y sus pruebas.
3. **No inventar reglas legales.** Si falta una regla en `REGLAS\\\_CALCULO.md`, la IA pregunta.
4. No cambiar una fórmula validada sin aprobación explícita de Rodolfo.
5. Antes de pasar al siguiente módulo: pruebas verdes y revisión de Rodolfo.
6. La hoja `Casos` de `docs/CALCULADORA\\\_REVISION.xlsx` es la referencia. Cuando un caso tenga valor en "Total según fuente externa" (MINTRAB u otra fuente validada), ese valor manda. Si el código y el caso no coinciden, se revisa primero el caso.

## 8\. Riesgos y avisos

* El cálculo es **referencial**, no asesoría legal. El aviso debe verse en el menú y en cada resultado.
* La app no es oficial ni está afiliada al MINTRAB, el IGSS ni ninguna entidad del Estado. No usar esas siglas como nombre ni como ícono.
* Los valores legales cambian (salario mínimo, IGSS, bonificación). Se revisan cada enero.
* No recopilar datos personales. Los cálculos no se guardan ni se envían.

