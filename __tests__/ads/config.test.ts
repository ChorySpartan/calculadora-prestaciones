import {
  ADMOB_TEST_APP_IDS,
  ADMOB_TEST_BANNER_IDS,
  ANUNCIOS_HABILITADOS,
  obtenerBannerUnitId,
} from "@/ads/config";

describe("configuración de anuncios", () => {
  test("usa IDs de prueba oficiales en desarrollo", () => {
    expect(ADMOB_TEST_BANNER_IDS.android).toBe(
      "ca-app-pub-3940256099942544/6300978111",
    );
    expect(ADMOB_TEST_BANNER_IDS.ios).toBe(
      "ca-app-pub-3940256099942544/2934735716",
    );
    expect(ADMOB_TEST_APP_IDS.android).toBe(
      "ca-app-pub-3940256099942544~3347511713",
    );
    expect(ADMOB_TEST_APP_IDS.ios).toBe(
      "ca-app-pub-3940256099942544~1458002511",
    );
  });

  test("oculta el banner en plataformas sin SDK o sin ID productivo", () => {
    if (ANUNCIOS_HABILITADOS) {
      expect(obtenerBannerUnitId("android", true)).toBe(
        ADMOB_TEST_BANNER_IDS.android,
      );
      expect(obtenerBannerUnitId("ios", true)).toBe(
        ADMOB_TEST_BANNER_IDS.ios,
      );
      expect(obtenerBannerUnitId("web", true)).toBeNull();
      expect(obtenerBannerUnitId("android", false)).toBeNull();
    } else {
      expect(obtenerBannerUnitId("android", true)).toBeNull();
    }
  });
});
