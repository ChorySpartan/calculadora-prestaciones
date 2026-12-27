import { useEffect, useState } from "react";
import { Image, StyleSheet, View } from "react-native";

import { colores } from "@/theme";

export const TEXTO_PANTALLA_INICIO =
  "Calculadora de Prestaciones en Guatemala";
export const DURACION_PANTALLA_INICIO_MS = 1000;

export function PantallaInicio() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const temporizador = setTimeout(
      () => setVisible(false),
      DURACION_PANTALLA_INICIO_MS,
    );
    return () => clearTimeout(temporizador);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <View
      style={estilos.contenedor}
      pointerEvents="none"
      accessible
      accessibilityRole="image"
      accessibilityLabel={TEXTO_PANTALLA_INICIO}
      testID="pantalla-inicio"
    >
      <Image
        source={require("../../assets/pantalla-inicio.png")}
        style={estilos.imagen}
        resizeMode="cover"
        accessible={false}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    ...StyleSheet.absoluteFill,
    zIndex: 100,
    elevation: 100,
    backgroundColor: colores.tarjeta,
  },
  imagen: {
    width: "100%",
    height: "100%",
  },
});
