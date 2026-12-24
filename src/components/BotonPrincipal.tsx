import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from "react-native";

import { bordes, colores, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";

export interface BotonPrincipalProps {
  titulo: string;
  onPress: () => void;
  deshabilitado?: boolean;
  accesibilidadEtiqueta?: string;
  testID?: string;
  estilo?: StyleProp<ViewStyle>;
}

export function BotonPrincipal({
  titulo,
  onPress,
  deshabilitado = false,
  accesibilidadEtiqueta,
  testID,
  estilo,
}: BotonPrincipalProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={deshabilitado}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accesibilidadEtiqueta ?? titulo}
      accessibilityState={{ disabled: deshabilitado }}
      style={({ pressed }) => [
        estilos.boton,
        deshabilitado ? estilos.botonDeshabilitado : null,
        pressed && !deshabilitado ? estilos.presionado : null,
        estilo,
      ]}
    >
      <Text style={[estilos.texto, deshabilitado ? estilos.textoDeshabilitado : null]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    minHeight: 52,
    borderRadius: radios.boton,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.md,
    backgroundColor: colores.primario,
    borderWidth: bordes.fino,
    borderColor: colores.primario,
  },
  botonDeshabilitado: {
    backgroundColor: colores.deshabilitado,
    borderColor: colores.deshabilitado,
  },
  presionado: {
    opacity: 0.9,
  },
  texto: {
    fontSize: tamanosTexto.boton,
    fontWeight: pesosTexto.seminegrita,
    color: colores.textoPrimario,
    textAlign: "center",
  },
  textoDeshabilitado: {
    color: colores.textoSobreDeshabilitado,
  },
});
