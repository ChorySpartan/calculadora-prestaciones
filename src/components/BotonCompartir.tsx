import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { TEXTOS_COMPARTIR } from "@/content/compartir";
import { bordes, colores, espaciado, radios } from "@/theme";
import { compartirTexto } from "@/utils/compartir";
import { construirTextoCompartirApp } from "@/utils/compartirResultado";

export interface BotonCompartirProps {
  mensaje?: string | (() => string);
  tituloDialogo?: string;
  etiquetaAccesibilidad?: string;
  onError?: () => void;
  deshabilitado?: boolean;
  testID?: string;
}

export function BotonCompartir({
  mensaje,
  tituloDialogo = TEXTOS_COMPARTIR.tituloDialogo,
  etiquetaAccesibilidad = TEXTOS_COMPARTIR.etiquetaCompartirApp,
  onError,
  deshabilitado = false,
  testID,
}: BotonCompartirProps) {
  const [compartiendo, setCompartiendo] = useState(false);

  const manejar = async () => {
    if (deshabilitado || compartiendo) {
      return;
    }
    setCompartiendo(true);
    try {
      const texto =
        typeof mensaje === "function"
          ? mensaje()
          : mensaje ?? construirTextoCompartirApp();
      const estado = await compartirTexto(texto, tituloDialogo);
      if (estado === "error") {
        onError?.();
      }
    } finally {
      setCompartiendo(false);
    }
  };

  const bloqueado = deshabilitado || compartiendo;
  const colorIcono = bloqueado
    ? colores.textoSobreDeshabilitado
    : colores.primario;

  return (
    <Pressable
      onPress={() => {
        void manejar();
      }}
      disabled={bloqueado}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={etiquetaAccesibilidad}
      accessibilityState={{ disabled: bloqueado }}
      style={({ pressed }) => [
        estilos.boton,
        bloqueado ? estilos.deshabilitado : null,
        pressed && !bloqueado ? estilos.presionado : null,
      ]}
    >
      <View style={estilos.icono} accessible={false}>
        <View
          style={[
            estilos.linea,
            estilos.lineaSuperior,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.linea,
            estilos.lineaMedia,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.linea,
            estilos.lineaInferior,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.nodo,
            estilos.nodoOrigen,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.nodo,
            estilos.nodoDestinoSuperior,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.nodo,
            estilos.nodoDestinoMedio,
            { backgroundColor: colorIcono },
          ]}
        />
        <View
          style={[
            estilos.nodo,
            estilos.nodoDestinoInferior,
            { backgroundColor: colorIcono },
          ]}
        />
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    minWidth: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.primarioSuave,
    paddingHorizontal: espaciado.sm,
  },
  deshabilitado: {
    backgroundColor: colores.deshabilitado,
    borderColor: colores.deshabilitado,
  },
  presionado: {
    opacity: 0.8,
  },
  icono: {
    width: 24,
    height: 24,
    position: "relative",
  },
  nodo: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  nodoOrigen: {
    left: 0,
    top: 9,
  },
  nodoDestinoSuperior: {
    right: 0,
    top: 0,
  },
  nodoDestinoMedio: {
    right: 0,
    top: 9,
  },
  nodoDestinoInferior: {
    right: 0,
    top: 18,
  },
  linea: {
    position: "absolute",
    height: 1.5,
    borderRadius: 1,
  },
  lineaMedia: {
    left: 3,
    top: 11.25,
    width: 18,
  },
  lineaSuperior: {
    left: 1.94,
    top: 6.75,
    width: 20.12,
    transform: [{ rotate: "-26.565deg" }],
  },
  lineaInferior: {
    left: 1.94,
    top: 15.75,
    width: 20.12,
    transform: [{ rotate: "26.565deg" }],
  },
});
