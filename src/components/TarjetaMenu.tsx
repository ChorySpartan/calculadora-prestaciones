import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { bordes, colores, dimensiones, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";

export interface TarjetaMenuProps {
  titulo: string;
  descripcion?: string;
  icono?: ReactNode;
  onPress: () => void;
  variante?: "normal" | "suave";
  testID?: string;
  accesibilidadEtiqueta?: string;
}

export function TarjetaMenu({
  titulo,
  descripcion,
  icono,
  onPress,
  variante = "normal",
  testID,
  accesibilidadEtiqueta,
}: TarjetaMenuProps) {
  const suave = variante === "suave";
  const etiqueta = accesibilidadEtiqueta ?? [titulo, descripcion].filter(Boolean).join(". ");

  return (
    <Pressable
      onPress={onPress}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      style={({ pressed }) => [
        estilos.tarjeta,
        suave && estilos.tarjetaSuave,
        pressed && estilos.presionada,
      ]}
    >
      <View style={[estilos.cajaIcono, suave && estilos.cajaIconoSuave]}>
        {typeof icono === "string" || typeof icono === "number" ? (
          <Text style={estilos.iconoTexto} accessible={false}>
            {icono}
          </Text>
        ) : (
          icono
        )}
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.titulo}>{titulo}</Text>
        {descripcion ? <Text style={estilos.descripcion}>{descripcion}</Text> : null}
      </View>
      <Text style={estilos.flecha} accessible={false}>
        ›
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.md,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tarjetaSuave: {
    backgroundColor: colores.primarioSuave,
    borderColor: colores.primarioSuave,
  },
  presionada: {
    opacity: 0.85,
  },
  cajaIcono: {
    width: dimensiones.contenedorIcono,
    height: dimensiones.contenedorIcono,
    borderRadius: radios.icono,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colores.primarioSuave,
  },
  cajaIconoSuave: {
    backgroundColor: colores.tarjeta,
  },
  iconoTexto: {
    fontSize: 20,
    color: colores.primario,
    fontWeight: pesosTexto.seminegrita,
  },
  textos: {
    flex: 1,
    marginLeft: espaciado.md,
  },
  titulo: {
    fontSize: tamanosTexto.subtitulo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  descripcion: {
    marginTop: 2,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  flecha: {
    marginLeft: espaciado.sm,
    fontSize: 24,
    color: colores.textoSuave,
  },
});
