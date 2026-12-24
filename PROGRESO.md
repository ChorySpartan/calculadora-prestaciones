# PROGRESO.md

Estado del proyecto. Actualízalo al terminar cada tarea. Es lo primero que se pega al coordinador cuando se abre un chat nuevo.

**Última actualización:** 2026-12-23
**Estado general:** P00-P18 completados. Proyecto listo para generar build firmado con EAS y ejecutar el checklist de publicación de `docs/PLAY_STORE.md` (CI con lint, typecheck y pruebas; EAS con perfiles development/preview/production; documentación de Play Store).

## Tareas

| Prompt | Descripción | Estado |
|---|---|---|
| P00 | Proyecto base | Hecho |
| P01 | Tipos y fechas | Hecho |
| P02 | Parámetros y jornada | Hecho |
| P03 | Reglas por tipo de terminación | Hecho |
| P04 | Indemnización | Hecho |
| P05 | Bono 14 | Hecho |
| P06 | Aguinaldo | Hecho |
| P07 | Vacaciones | Hecho |
| P08 | Horas extras | Hecho |
| P09 | Salario líquido | Hecho |
| P10 | Orquestador y casos | Hecho |
| P11 | Tema y componentes base | Hecho |
| P12 | Menú principal y navegación | Hecho |
| P13 | Prestaciones y resultado | Hecho |
| P14 | Salario líquido y horas extras (pantallas) | Hecho |
| P15 | Sabías que, Política y Contacto | Hecho |
| P16 | Anuncios | Hecho |
| P17 | Compartir y pulido | Hecho |
| P18 | CI, compilación y publicación | Hecho |

Estados: Pendiente, En curso, Hecho, Bloqueado.

## Decisiones recientes

- 2026-12-22: convención de rutas/código — las rutas viven en `src/app/` (Expo Router). El código no-ruta permanece en `src/` (`domain`, `config`, `components`, `theme`, `utils`, `state`, `content`, `ads`).
- 2026-12-23: estado global de jornada en `src/state/JornadaContext.tsx` (`JornadaProvider` en el layout raíz); pantallas destino del menú creadas como marcadores hasta P13–P15.
- 2026-12-23: anuncios con `react-native-google-mobile-ads` (IDs de prueba en desarrollo; IDs productivos solo por variables `EXPO_PUBLIC_ADMOB_BANNER_*`; banner oculto si falta SDK, ID o falla la carga).
- 2026-12-23: compartir usa el menú nativo del sistema (`Share`) con texto plano generado en `src/utils/compartirResultado.ts`; se omite la hoja personalizada del prototipo por la decisión aceptada de usar el menú del sistema.
- 2026-12-23: CI en `.github/workflows/ci.yml` (Node 22: `npm ci`, lint, typecheck y tests); EAS en `eas.json` con perfiles `development`/`preview` (APK interno) y `production` (AAB, `autoIncrement`); variables productivas de AdMob solo por EAS Environment Variables.

## Bloqueos y dudas abiertas

- Contrastar los totales de la hoja `Casos` con el MINTRAB antes de publicar.
- Confirmar antes del build de producción: `android.package` definitivo y App IDs productivos de AdMob en `app.json`/EAS. Correo de contacto (`inquisidor720@gmail.com`) y URL pública de privacidad (`https://calculadora-prestaciones-gt.netlify.app/`) ya configurados. Ver `docs/PLAY_STORE.md`.

## Próximo paso

- Ejecutar el checklist de `docs/PLAY_STORE.md`: configurar credenciales EAS/Play, reemplazar IDs de prueba de AdMob y generar el AAB firmado en pista interna.