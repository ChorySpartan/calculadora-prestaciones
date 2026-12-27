import { Pressable, StyleSheet, Text, View } from "react-native";

import { colores, dimensiones, pesosTexto, radios, tamanosTexto } from "@/theme";

export interface BotonAyudaProps {
  activo: boolean;
  onPress: () => void;
  accesibilidadEtiqueta: string;
  testID?: string;
}

export function BotonAyuda({
  activo,
  onPress,
  accesibilidadEtiqueta,
  testID,
}: BotonAyudaProps) {
  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accesibilidadEtiqueta}
      accessibilityState={{ expanded: activo }}
      style={({ pressed }) => [estilos.area, pressed ? estilos.presionado : null]}
    >
      <View style={[estilos.circulo, activo ? estilos.circuloActivo : null]}>
        <Text style={estilos.interrogacion} accessible={false}>
          ?
        </Text>
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  area: {
    width: dimensiones.tactilMinimo,
    height: dimensiones.tactilMinimo,
    alignItems: "center",
    justifyContent: "center",
  },
  presionado: {
    opacity: 0.85,
  },
  circulo: {
    width: 32,
    height: 32,
    borderRadius: radios.pastilla,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colores.primario,
  },
  circuloActivo: {
    backgroundColor: colores.texto,
  },
  interrogacion: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.negrita,
    color: colores.textoPrimario,
    textAlign: "center",
  },
});
