import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colores, espaciado, pesosTexto, radios, tamanosTexto } from "@/theme";

export interface CasillaVerificacionProps {
  etiqueta: string;
  activa: boolean;
  onChange: (activa: boolean) => void;
  deshabilitada?: boolean;
  motivo?: string;
  ayuda?: string;
  accesorio?: ReactNode;
  accesibilidadEtiqueta?: string;
  testID?: string;
}

export function CasillaVerificacion({
  etiqueta,
  activa,
  onChange,
  deshabilitada = false,
  motivo,
  ayuda,
  accesorio,
  accesibilidadEtiqueta,
  testID,
}: CasillaVerificacionProps) {
  const textoAyuda = deshabilitada ? motivo ?? ayuda : ayuda ?? motivo;

  return (
    <View style={estilos.contenedor}>
      <Pressable
        onPress={() => onChange(!activa)}
        disabled={deshabilitada}
        testID={testID}
        accessibilityRole="checkbox"
        accessibilityLabel={accesibilidadEtiqueta ?? etiqueta}
        accessibilityState={{ checked: activa, disabled: deshabilitada }}
        style={({ pressed }) => [
          estilos.fila,
          pressed && !deshabilitada ? estilos.presionada : null,
        ]}
      >
        <View
          style={[
            estilos.caja,
            activa ? estilos.cajaActiva : null,
            deshabilitada ? estilos.cajaDeshabilitada : null,
          ]}
        >
          {activa ? (
            <Text style={estilos.marca} accessible={false}>
              ✓
            </Text>
          ) : null}
        </View>
        <Text
          style={[
            estilos.etiqueta,
            deshabilitada ? estilos.etiquetaDeshabilitada : null,
          ]}
        >
          {etiqueta}
        </Text>
        {accesorio ? <View style={estilos.accesorio}>{accesorio}</View> : null}
      </Pressable>
      {textoAyuda ? (
        <Text style={estilos.ayuda}>{textoAyuda}</Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: espaciado.xs,
  },
  fila: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: espaciado.xs,
  },
  presionada: {
    opacity: 0.8,
  },
  caja: {
    width: 24,
    height: 24,
    borderRadius: radios.campo / 2,
    borderWidth: 2,
    borderColor: colores.borde,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colores.tarjeta,
  },
  cajaActiva: {
    borderColor: colores.primario,
    backgroundColor: colores.primario,
  },
  cajaDeshabilitada: {
    backgroundColor: colores.deshabilitado,
    borderColor: colores.deshabilitado,
  },
  marca: {
    fontSize: tamanosTexto.auxiliar,
    fontWeight: pesosTexto.negrita,
    color: colores.textoPrimario,
  },
  etiqueta: {
    flex: 1,
    marginLeft: espaciado.md,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  etiquetaDeshabilitada: {
    color: colores.textoSuave,
  },
  accesorio: {
    marginLeft: espaciado.sm,
  },
  ayuda: {
    marginLeft: 36,
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
});
