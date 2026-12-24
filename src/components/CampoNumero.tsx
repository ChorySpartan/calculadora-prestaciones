import { StyleSheet, Text, TextInput, View } from "react-native";

import { bordes, colores, espaciado, pesosTexto, radios, tamanosTexto } from "@/theme";

export interface CampoNumeroProps {
  etiqueta: string;
  valor: string;
  onChangeText: (texto: string) => void;
  marcador?: string;
  ayuda?: string;
  error?: string;
  deshabilitado?: boolean;
  maximoDecimales?: number;
  accesibilidadEtiqueta?: string;
  testID?: string;
  onBlur?: () => void;
}

export function CampoNumero({
  etiqueta,
  valor,
  onChangeText,
  marcador = "0",
  ayuda,
  error,
  deshabilitado = false,
  maximoDecimales = 2,
  accesibilidadEtiqueta,
  testID,
  onBlur,
}: CampoNumeroProps) {
  const mensaje = error ?? ayuda;

  const manejarCambio = (texto: string) => {
    const limpio = texto.replace(/[^0-9.]/g, "");
    const partes = limpio.split(".");
    const normalizado =
      partes.length > 1
        ? `${partes[0]}.${partes.slice(1).join("").slice(0, maximoDecimales)}`
        : partes[0];
    onChangeText(normalizado);
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        value={valor}
        onChangeText={manejarCambio}
        onBlur={onBlur}
        editable={!deshabilitado}
        keyboardType={maximoDecimales > 0 ? "decimal-pad" : "number-pad"}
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
