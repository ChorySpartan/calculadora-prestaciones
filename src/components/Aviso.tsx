import type { ReactNode } from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { bordes, colores, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";

export type VarianteAviso = "info" | "error";

export interface AvisoProps {
  texto: string;
  titulo?: string;
  variante?: VarianteAviso;
  icono?: ReactNode;
  testID?: string;
  estilo?: StyleProp<ViewStyle>;
}

export function Aviso({
  texto,
  titulo,
  variante = "info",
  icono,
  testID,
  estilo,
}: AvisoProps) {
  const esError = variante === "error";
  const etiqueta = [titulo, texto].filter(Boolean).join(". ");

  return (
    <View
      style={[estilos.aviso, esError ? estilos.avisoError : estilos.avisoInfo, estilo]}
      accessible
      accessibilityRole={esError ? "alert" : "text"}
      accessibilityLabel={etiqueta}
      testID={testID}
    >
      <View style={[estilos.icono, esError ? estilos.iconoError : null]}>
        {icono ?? (
          <Text style={estilos.iconoTexto} accessible={false}>
            {esError ? "!" : "i"}
          </Text>
        )}
      </View>
      <View style={estilos.contenido}>
        {titulo ? (
          <Text style={[estilos.titulo, esError ? estilos.textoError : null]}>
            {titulo}
          </Text>
        ) : null}
        <Text style={[estilos.texto, esError ? estilos.textoError : null]}>
          {texto}
        </Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  aviso: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: espaciado.md,
    borderRadius: radios.campo,
    borderWidth: bordes.fino,
  },
  avisoInfo: {
    backgroundColor: colores.primarioSuave,
    borderColor: colores.primarioSuave,
  },
  avisoError: {
    backgroundColor: colores.errorSuave,
    borderColor: colores.error,
  },
  icono: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: espaciado.sm,
    backgroundColor: colores.primario,
  },
  iconoError: {
    backgroundColor: colores.error,
  },
  iconoTexto: {
    fontSize: tamanosTexto.auxiliar,
    fontWeight: pesosTexto.negrita,
    color: colores.textoPrimario,
  },
  contenido: {
    flex: 1,
  },
  titulo: {
    marginBottom: 2,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  texto: {
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 20,
    color: colores.texto,
  },
  textoError: {
    color: colores.error,
  },
});
