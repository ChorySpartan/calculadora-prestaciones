import { useState } from "react";
import { Platform, StyleSheet, View } from "react-native";

import { obtenerBannerUnitId } from "@/ads/config";
import { colores, dimensiones, espaciado } from "@/theme";

type ModuloAnuncios = typeof import("react-native-google-mobile-ads");

let sdkCache: ModuloAnuncios | null | undefined;

function obtenerSdk(): ModuloAnuncios | null {
  if (sdkCache !== undefined) {
    return sdkCache;
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    sdkCache = require("react-native-google-mobile-ads") as ModuloAnuncios;
  } catch {
    sdkCache = null;
  }
  return sdkCache;
}

export interface BannerAdProps {
  testID?: string;
}

export function BannerAd({ testID }: BannerAdProps) {
  const [fallo, setFallo] = useState(false);
  const unitId = obtenerBannerUnitId(Platform.OS);
  const sdk = obtenerSdk();

  if (fallo || !unitId || !sdk) {
    return null;
  }

  const ComponenteBanner = sdk.BannerAd;

  return (
    <View style={estilos.contenedor} testID={testID}>
      <ComponenteBanner
        unitId={unitId}
        size={sdk.BannerAdSize.BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdFailedToLoad={() => setFallo(true)}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.sm,
    paddingBottom: espaciado.sm,
    backgroundColor: colores.fondo,
  },
});
