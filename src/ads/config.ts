export const ADMOB_TEST_APP_IDS = {
  android: "ca-app-pub-3940256099942544~3347511713",
  ios: "ca-app-pub-3940256099942544~1458002511",
} as const;

export const ADMOB_TEST_BANNER_IDS = {
  android: "ca-app-pub-3940256099942544/6300978111",
  ios: "ca-app-pub-3940256099942544/2934735716",
} as const;

export const ANUNCIOS_HABILITADOS =
  process.env.EXPO_PUBLIC_ADMOB_ENABLED !== "0" &&
  process.env.EXPO_PUBLIC_ADMOB_ENABLED !== "false";

const BANNER_PRODUCCION = {
  android: process.env.EXPO_PUBLIC_ADMOB_BANNER_ANDROID,
  ios: process.env.EXPO_PUBLIC_ADMOB_BANNER_IOS,
} as const;

function estaEnDesarrollo(): boolean {
  return typeof __DEV__ !== "undefined" && __DEV__;
}

export function obtenerBannerUnitId(
  plataforma: string,
  desarrollo: boolean = estaEnDesarrollo(),
): string | null {
  if (!ANUNCIOS_HABILITADOS) {
    return null;
  }
  if (plataforma !== "android" && plataforma !== "ios") {
    return null;
  }
  if (desarrollo) {
    return ADMOB_TEST_BANNER_IDS[plataforma];
  }
  const idProduccion = BANNER_PRODUCCION[plataforma];
  if (!idProduccion || idProduccion.trim() === "") {
    return null;
  }
  return idProduccion.trim();
}
