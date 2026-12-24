import { StyleSheet, Text, View } from "react-native";

import { bordes, colores, espaciado, pesosTexto, tamanosTexto } from "@/theme";
import { formatoMoneda } from "@/utils/formatoMoneda";

export interface FilaResultadoProps {
  etiqueta: string;
  monto: number;
  esTotal?: boolean;
  conSeparador?: boolean;
  testID?: string;
}

export function FilaResultado({
  etiqueta,
  monto,
  esTotal = false,
  conSeparador = true,
  testID,
}: FilaResultadoProps) {
  const montoFormateado = formatoMoneda(monto);

  return (
    <View
      style={[
        estilos.fila,
        esTotal ? estilos.filaTotal : conSeparador ? estilos.filaNormal : null,
      ]}
      accessible
      accessibilityLabel={`${etiqueta}: ${montoFormateado}`}
      testID={testID}
    >
      <Text style={[estilos.etiqueta, esTotal ? estilos.etiquetaTotal : null]}>
        {etiqueta}
      </Text>
      <Text style={[estilos.monto, esTotal ? estilos.montoTotal : null]}>
        {montoFormateado}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: espaciado.md,
  },
  filaNormal: {
    borderBottomWidth: bordes.fino,
    borderBottomColor: colores.borde,
  },
  filaTotal: {
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xs,
  },
  etiqueta: {
    flex: 1,
    marginRight: espaciado.md,
    fontSize: tamanosTexto.cuerpo,
    color: colores.texto,
    fontWeight: pesosTexto.normal,
  },
  etiquetaTotal: {
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  monto: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
    textAlign: "right",
  },
  montoTotal: {
    fontSize: tamanosTexto.montoTotal,
    fontWeight: pesosTexto.negrita,
  },
});
