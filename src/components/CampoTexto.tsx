import { StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";

import { bordes, colores, espaciado, pesosTexto, radios, tamanosTexto } from "@/theme";

export interface CampoTextoProps {
  etiqueta: string;
  valor: string;
  onChangeText: (texto: string) => void;
  marcador?: string;
  ayuda?: string;
  error?: string;
  deshabilitado?: boolean;
  multilinea?: boolean;
  keyboardType?: TextInputProps["keyboardType"];
  autoCapitalize?: TextInputProps["autoCapitalize"];
  autoCorrect?: boolean;
  accesibilidadEtiqueta?: string;
  testID?: string;
  onBlur?: () => void;
}

export function CampoTexto({
  etiqueta,
  valor,
  onChangeText,
  marcador,
  ayuda,
  error,
  deshabilitado = false,
  multilinea = false,
  keyboardType = "default",
  autoCapitalize = "sentences",
  autoCorrect = true,
  accesibilidadEtiqueta,
  testID,
  onBlur,
}: CampoTextoProps) {
  const mensaje = error ?? ayuda;

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        value={valor}
        onChangeText={onChangeText}
        onBlur={onBlur}
        editable={!deshabilitado}
        multiline={multilinea}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        placeholder={marcador}
        placeholderTextColor={colores.textoSuave}
        textAlignVertical={multilinea ? "top" : "center"}
        style={[
          estilos.campo,
          multilinea ? estilos.campoMultilinea : null,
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
  etiqueta: {
    marginBottom: espaciado.sm,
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
  campoMultilinea: {
    minHeight: 120,
    paddingTop: espaciado.md,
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
    lineHeight: 17,
    color: colores.textoSuave,
  },
  mensajeError: {
    color: colores.error,
  },
});
