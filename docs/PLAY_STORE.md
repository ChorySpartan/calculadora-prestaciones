# PLAY_STORE.md — Checklist de compilación y publicación

Guía operativa para generar el primer AAB firmado con EAS y publicar la v1 de **Calculadora de Prestaciones** en Google Play. No guardes contraseñas, keystores, tokens ni JSON de cuentas de servicio en el repositorio.

## 1\. Estado previo al primer build

- [ ] Confirmar el `android.package` definitivo en `app.json` (`com.calculadoraprestaciones.app` es provisional). No se puede cambiar después de publicar en Play.
- [x] Nombre de la app configurado en `app.json`: **Calculadora de Prestaciones en Guatemala**. Confirmar que el nombre de tienda y la marca comercial coincidan.
- [ ] Iniciar sesión en Expo con `npx eas-cli@latest login` y vincular el proyecto con `npx eas-cli@latest init`.
- [ ] Confirmar que `npm run lint`, `npm run typecheck` y `npm test` van en verde (`CI` lo valida en cada push/PR).
- [ ] Contrastar los totales de `docs/CALCULADORA_REVISION.xlsx` (hoja `Casos`) con una fuente externa (MINTRAB) antes de publicar.

## 2\. Variables y App IDs de AdMob

En desarrollo se usan los IDs de prueba oficiales de Google:

- App ID Android de prueba: `ca-app-pub-3940256099942544~3347511713`
- Banner Android de prueba: `ca-app-pub-3940256099942544/6300978111`

Antes de un build de producción:

- [ ] Crear la app y la unidad de banner en la consola de AdMob.
- [ ] Reemplazar los `androidAppId`/`iosAppId` de prueba del plugin `react-native-google-mobile-ads` en `app.json` por los App IDs productivos (coordinarlos con EAS; no dejar IDs de prueba en producción).
- [ ] Configurar en EAS Environment Variables del entorno `production` (no en el repo):
  - `EXPO_PUBLIC_ADMOB_ENABLED=true`
  - `EXPO_PUBLIC_ADMOB_BANNER_ANDROID=<ID de banner productivo>`
  - `EXPO_PUBLIC_ADMOB_BANNER_IOS=<ID de banner productivo, cuando aplique>`
- [ ] Verificar que no se hayan commiteado `.env`, keystores ni secretos.
- [ ] Recordar el comportamiento seguro de `src/ads/config.ts` y `src/ads/BannerAd.tsx`: si falta el ID productivo, la plataforma no tiene SDK o la carga falla, el banner simplemente no se muestra; los cálculos siguen funcionando.

## 3\. Firma y credenciales

- [ ] Ejecutar `npx eas-cli@latest build --platform android --profile production` para generar el `.aab`.
- [ ] Dejar que EAS gestione el keystore (`credentialsSource: remote` por defecto) o configurar credenciales propias fuera del repo.
- [ ] Guardar respaldo del keystore y sus contraseñas en un gestor seguro; perder la firma impide actualizar la app.
- [ ] Para subida automática: crear una cuenta de servicio de Google Play y configurarla en EAS o usar `npx eas-cli@latest submit --platform android --profile production`. No incluir el JSON de la cuenta de servicio en git.
- [ ] `submit.production.android.track` está en `internal`; cambiar a `production` solo cuando el AAB haya pasado pruebas internas/cerradas.

## 4\. Pruebas antes de subir

- [ ] Instalar un build nativo interno (`eas build --platform android --profile development` o `preview`), no solo Expo Go: la librería de anuncios usa código nativo.
- [ ] Verificar en el build nativo que el banner AdMob de prueba se muestra al pie, respeta el área segura, queda separado de los botones y no tapa formularios ni el CTA.
- [ ] Probar el banner sin conexión: debe fallar en silencio sin bloquear cálculos.
- [ ] Revisar todas las pantallas a 360 dp y 412 dp de ancho (menú, Prestaciones, Resultado, Salario Líquido, Horas Extras, Sabías que..., Política y Contacto).
- [ ] Probar: cálculo de Prestaciones con ejemplo del Excel, bloqueo de indemnización, errores de fechas/salarios/vacaciones, salario líquido con/sin IGSS y bonificación, horas extras con las 3 jornadas, compartir nativo (incluida cancelación), enlaces de Política/Contacto y `mailto:`.
- [ ] Revisar que el aviso legal y la política de privacidad sigan siendo coherentes con el uso de AdMob.
- [ ] Probar el AAB en una pista interna de Play Console con Play App Signing y revisar el informe previo al lanzamiento.

## 5\. Play Console

- [ ] Crear la app en Play Console con el nombre definitivo, idioma español y categoría correspondiente.
- [ ] Completar ficha de tienda: descripción corta y larga, ícono 512×512, gráfico destacado 1024×500, capturas de teléfono (mínimo 2) y correo de contacto.
- [ ] Subir el AAB a pista interna y luego cerrar la pista de pruebas cuando el equipo valide.
- [ ] Completar **Seguridad de los datos**: los datos que ingresas (fechas, salarios, horas, mensajes) se procesan localmente y no se envían a servidores de la app; no hay cuentas. Declarar de forma veraz lo que corresponde al SDK de anuncios de terceros (identificadores del dispositivo/datos de uso según la política de Google AdMob).
- [ ] Completar **Contenido de la app**: declara que contiene anuncios; sin compras; no es una app oficial del Estado ni está afiliada a MINTRAB, IGSS ni entidades gubernamentales.
- [ ] Completar cuestionario de clasificación de contenido, público objetivo y política de privacidad con la URL pública `https://calculadora-prestaciones-gt.netlify.app/`.
- [x] URL pública de la Política de Privacidad incluida en la app (`src/content/informativas.ts` → `URL_POLITICA_PRIVACIDAD`) y coincidente con la página publicada: `https://calculadora-prestaciones-gt.netlify.app/`. Verificar que el contenido publicado siga coincidiendo con el texto de la app antes de cada actualización.
- [ ] Confirmar país/región de distribución y completar la declaración de funciones de IA si aplica.
- [ ] Enviar a revisión. No publicar en producción hasta tener el AAB firmado, las pruebas internas aprobadas y los IDs productivos de AdMob configurados.

## 6\. Pendientes conocidos antes del lanzamiento

- [x] Correo de contacto configurado en `src/content/informativas.ts` (`CORREO_CONTACTO = "inquisidor720@gmail.com"`); reflejarlo también en la ficha de Play Console.
- [ ] Revisar que el `versionCode` inicial (1) y `version` (1.0.0) sean los definitivos.
- [ ] Repetir la revisión anual de parámetros legales (salario mínimo, IGSS, bonificación y leyenda de año) antes de cada actualización.
