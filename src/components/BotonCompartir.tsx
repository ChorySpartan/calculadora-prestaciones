import { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { TEXTOS_COMPARTIR } from "@/content/compartir";
import {
  bordes,
  colores,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";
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
      <Text
        style={[estilos.icono, bloqueado ? estilos.iconoDeshabilitado : null]}
        accessible={false}
      >
        ⤴
      </Text>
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
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  iconoDeshabilitado: {
    color: colores.textoSobreDeshabilitado,
  },
});
