import type { ReactNode } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { bordes, colores, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";

export interface CampoMonedaProps {
  etiqueta: string;
  valor: string;
  onChangeText: (texto: string) => void;
  marcador?: string;
  ayuda?: string;
  error?: string;
  deshabilitado?: boolean;
  accesibilidadEtiqueta?: string;
  accionEtiqueta?: ReactNode;
  testID?: string;
  onBlur?: () => void;
  onFocus?: () => void;
}

export function CampoMoneda({
  etiqueta,
  valor,
  onChangeText,
  marcador = "Q. 0.00",
  ayuda,
  error,
  deshabilitado = false,
  accesibilidadEtiqueta,
  accionEtiqueta,
  testID,
  onBlur,
  onFocus,
}: CampoMonedaProps) {
  const mensaje = error ?? ayuda;

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.filaEtiqueta}>
        <Text style={estilos.etiqueta}>{etiqueta}</Text>
        {accionEtiqueta}
      </View>
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        onBlur={onBlur}
        onFocus={onFocus}
        editable={!deshabilitado}
        keyboardType="decimal-pad"
        placeholder={marcador}
        placeholderTextColor={colores.textoSuave}
        style={[
          estilos.campo,
          error ? estilos.campoError : null,
          deshabilitado ? estilos.campoDeshabilitado : null,
        ]}
        accessibilityLabel={accesibilidadEtiqueta ?? etiqueta}
        accessibilityHint={mensaje}
        accessibilityState={{ disabled: deshabilitado }}
        testID={testID}
      />
      {mensaje ? (
        <Text
          style={[estilos.mensaje, error ? estilos.mensajeError : null]}
          accessibilityRole={error ? "alert" : undefined}
        >
          {mensaje}
        </Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: espaciado.md,
  },
  filaEtiqueta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: espaciado.sm,
  },
  etiqueta: {
    flex: 1,
    marginRight: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  campo: {
    minHeight: 48,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    borderRadius: radios.campo,
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.sm,
    backgroundColor: colores.tarjeta,
    fontSize: tamanosTexto.cuerpo,
    color: colores.texto,
  },
  campoError: {
    borderColor: colores.error,
  },
  campoDeshabilitado: {
    backgroundColor: colores.fondo,
    color: colores.textoSuave,
  },
  mensaje: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  mensajeError: {
    color: colores.error,
  },
});
