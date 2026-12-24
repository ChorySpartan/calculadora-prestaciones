import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { bordes, colores, espaciado, pesosTexto, radios, tamanosTexto } from "@/theme";

export interface FilaSelectorProps {
  titulo: string;
  subtitulo?: string;
  icono?: ReactNode;
  onPress: () => void;
  error?: string;
  deshabilitada?: boolean;
  testID?: string;
  accesibilidadEtiqueta?: string;
}

export function FilaSelector({
  titulo,
  subtitulo,
  icono,
  onPress,
  error,
  deshabilitada = false,
  testID,
  accesibilidadEtiqueta,
}: FilaSelectorProps) {
  const etiqueta = accesibilidadEtiqueta ?? [titulo, subtitulo].filter(Boolean).join(". ");

  return (
    <View style={estilos.contenedor}>
      <Pressable
        onPress={onPress}
        disabled={deshabilitada}
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={etiqueta}
        accessibilityHint={error}
        accessibilityState={{ disabled: deshabilitada }}
        style={({ pressed }) => [
          estilos.tarjeta,
          error ? estilos.tarjetaError : null,
          deshabilitada ? estilos.tarjetaDeshabilitada : null,
          pressed && !deshabilitada ? estilos.presionada : null,
        ]}
      >
        <View style={estilos.cajaIcono}>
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
          {subtitulo ? (
            <Text style={[estilos.subtitulo, error ? estilos.subtituloError : null]}>
              {subtitulo}
            </Text>
          ) : null}
        </View>
        <Text style={estilos.flecha} accessible={false}>
          ›
        </Text>
      </Pressable>
      {error ? (
        <Text style={estilos.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: espaciado.md,
  },
  tarjeta: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: espaciado.md,
    paddingVertical: espaciado.md,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tarjetaError: {
    borderColor: colores.error,
  },
  tarjetaDeshabilitada: {
    backgroundColor: colores.fondo,
  },
  presionada: {
    opacity: 0.85,
  },
  cajaIcono: {
    width: 40,
    height: 40,
    borderRadius: radios.icono,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colores.primarioSuave,
  },
  iconoTexto: {
    fontSize: 20,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  textos: {
    flex: 1,
    marginLeft: espaciado.md,
    marginRight: espaciado.sm,
  },
  titulo: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  subtitulo: {
    marginTop: 2,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  subtituloError: {
    color: colores.error,
  },
  flecha: {
    fontSize: 24,
    color: colores.primario,
  },
  error: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.error,
  },
});
