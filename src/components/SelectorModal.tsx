import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { bordes, colores, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";

export interface OpcionSelector<T extends string = string> {
  valor: T;
  titulo: string;
  descripcion?: string;
}

export interface SelectorModalProps<T extends string> {
  visible: boolean;
  titulo: string;
  descripcion?: string;
  opciones: readonly OpcionSelector<T>[];
  seleccionado?: T | null;
  onSeleccionar: (valor: T) => void;
  onCerrar: () => void;
  testID?: string;
}

export function SelectorModal<T extends string>({
  visible,
  titulo,
  descripcion,
  opciones,
  seleccionado,
  onSeleccionar,
  onCerrar,
  testID,
}: SelectorModalProps<T>) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCerrar}>
      <View style={estilos.fondoModal}>
        <View style={estilos.tarjeta} testID={testID}>
          <View style={estilos.encabezado}>
            <View style={estilos.encabezadoTextos}>
              <Text style={estilos.titulo}>{titulo}</Text>
              {descripcion ? (
                <Text style={estilos.descripcion}>{descripcion}</Text>
              ) : null}
            </View>
            <Pressable
              onPress={onCerrar}
              accessibilityRole="button"
              accessibilityLabel={`Cerrar ${titulo}`}
              style={estilos.botonCerrar}
            >
              <Text style={estilos.textoCerrar} accessible={false}>
                ✕
              </Text>
            </Pressable>
          </View>

          <ScrollView keyboardShouldPersistTaps="handled">
            {opciones.map((opcion) => {
              const activa = seleccionado === opcion.valor;
              const etiqueta = opcion.descripcion
                ? `${opcion.titulo}. ${opcion.descripcion}`
                : opcion.titulo;
              return (
                <Pressable
                  key={opcion.valor}
                  onPress={() => onSeleccionar(opcion.valor)}
                  accessibilityRole="button"
                  accessibilityLabel={etiqueta}
                  accessibilityState={{ selected: activa }}
                  style={({ pressed }) => [
                    estilos.opcion,
                    activa ? estilos.opcionActiva : null,
                    pressed ? estilos.opcionPresionada : null,
                  ]}
                >
                  <View style={estilos.textosOpcion}>
                    <Text style={estilos.tituloOpcion}>{opcion.titulo}</Text>
                    {opcion.descripcion ? (
                      <Text style={estilos.descripcionOpcion}>{opcion.descripcion}</Text>
                    ) : null}
                  </View>
                  {activa ? (
                    <Text style={estilos.marcaSeleccion} accessible={false}>
                      ✓
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fondoModal: {
    flex: 1,
    justifyContent: "center",
    padding: espaciado.lg,
    backgroundColor: "rgba(20, 32, 43, 0.45)",
  },
  tarjeta: {
    maxHeight: "80%",
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
    padding: espaciado.lg,
  },
  encabezado: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: espaciado.sm,
  },
  encabezadoTextos: {
    flex: 1,
    marginRight: espaciado.sm,
  },
  descripcion: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  titulo: {
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.negrita,
    color: colores.texto,
  },
  botonCerrar: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.campo,
    backgroundColor: colores.fondo,
  },
  textoCerrar: {
    fontSize: 18,
    color: colores.texto,
    fontWeight: pesosTexto.seminegrita,
  },
  opcion: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: espaciado.md,
    paddingVertical: espaciado.md,
    marginBottom: espaciado.sm,
    borderRadius: radios.campo,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  opcionActiva: {
    borderColor: colores.primario,
    backgroundColor: colores.primarioSuave,
  },
  opcionPresionada: {
    opacity: 0.85,
  },
  textosOpcion: {
    flex: 1,
    marginRight: espaciado.sm,
  },
  tituloOpcion: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  descripcionOpcion: {
    marginTop: 2,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  marcaSeleccion: {
    fontSize: 18,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
});
