import { useEffect, useRef } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { bordes, colores, dimensiones, espaciado, pesosTexto, radios, tamanosTexto } from "@/theme";
import { calcularDesplazamientoSalario } from "@/utils/desplazamientoSalarios";
import { BotonPrincipal } from "./BotonPrincipal";
import { CampoMoneda } from "./CampoMoneda";

export interface ModalUltimosSalariosProps {
  visible: boolean;
  valores: readonly string[];
  titulo: string;
  ayuda?: string;
  cantidad?: number;
  onChangeValor: (indice: number, texto: string) => void;
  onChangeCantidad?: (cantidad: number) => void;
  onCerrar: () => void;
  onListo: () => void;
  testID?: string;
}

const CANTIDADES_SALARIOS = [1, 2, 3, 4, 5, 6] as const;

export function ModalUltimosSalarios({
  visible,
  valores,
  titulo,
  ayuda,
  cantidad,
  onChangeValor,
  onChangeCantidad,
  onCerrar,
  onListo,
  testID,
}: ModalUltimosSalariosProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const indiceEnfocadoRef = useRef<number | null>(null);
  const cantidadVisible = Math.min(
    6,
    Math.max(1, cantidad ?? valores.length),
  );
  const valoresVisibles = valores.slice(0, cantidadVisible);

  const enfocarSalario = (indice: number) => {
    const destino = calcularDesplazamientoSalario(indice);
    if (destino === "final") {
      scrollRef.current?.scrollToEnd({ animated: true });
      return;
    }
    scrollRef.current?.scrollTo({ y: destino, animated: true });
  };

  useEffect(() => {
    const evento =
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const suscripcion = Keyboard.addListener(evento, () => {
      const indice = indiceEnfocadoRef.current;
      if (visible && indice !== null) {
        requestAnimationFrame(() => enfocarSalario(indice));
      }
    });
    return () => suscripcion.remove();
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCerrar}
    >
      <KeyboardAvoidingView
        style={estilos.fondo}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={estilos.tarjeta} testID={testID}>
          <View style={estilos.encabezado}>
            <Text style={estilos.titulo}>{titulo}</Text>
            <Pressable
              onPress={onCerrar}
              accessibilityRole="button"
              accessibilityLabel="Cerrar últimos 6 salarios"
              style={estilos.botonCerrar}
            >
              <Text style={estilos.textoCerrar} accessible={false}>
                ✕
              </Text>
            </Pressable>
          </View>
          {ayuda ? <Text style={estilos.ayuda}>{ayuda}</Text> : null}
          <Text style={estilos.etiquetaCantidad}>Cantidad de salarios</Text>
          <View style={estilos.selectorCantidad} testID="selector-cantidad-salarios">
            {CANTIDADES_SALARIOS.map((opcion) => {
              const activa = opcion === cantidadVisible;
              return (
                <Pressable
                  key={opcion}
                  onPress={() => {
                    indiceEnfocadoRef.current = null;
                    onChangeCantidad?.(opcion);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`Mostrar ${opcion} ${opcion === 1 ? "salario" : "salarios"}`}
                  accessibilityState={{ selected: activa }}
                  style={[estilos.opcionCantidad, activa ? estilos.opcionCantidadActiva : null]}
                  testID={`cantidad-salarios-${opcion}`}
                >
                  <Text
                    style={[
                      estilos.textoOpcionCantidad,
                      activa ? estilos.textoOpcionCantidadActiva : null,
                    ]}
                  >
                    {opcion}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <ScrollView
            ref={scrollRef}
            style={estilos.scroll}
            contentContainerStyle={estilos.contenidoScroll}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            {valoresVisibles.map((valor, indice) => (
              <CampoMoneda
                key={indice}
                etiqueta={`Salario ${indice + 1}`}
                valor={valor}
                onChangeText={(texto) => onChangeValor(indice, texto)}
                onFocus={() => {
                  indiceEnfocadoRef.current = indice;
                  enfocarSalario(indice);
                }}
                marcador="Q. 0.00"
                testID={`salario-${indice + 1}`}
              />
            ))}
          </ScrollView>
          <BotonPrincipal
            titulo="Listo"
            onPress={onListo}
            testID="listo-ultimos-salarios"
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  fondo: {
    flex: 1,
    paddingHorizontal: dimensiones.margenLateral,
    paddingVertical: espaciado.lg,
    backgroundColor: "rgba(20, 32, 43, 0.45)",
  },
  tarjeta: {
    flex: 1,
    width: "100%",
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
  },
  titulo: {
    flex: 1,
    marginRight: espaciado.sm,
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
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  ayuda: {
    marginTop: espaciado.xs,
    marginBottom: espaciado.md,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  etiquetaCantidad: {
    marginBottom: espaciado.xs,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  selectorCantidad: {
    flexDirection: "row",
    gap: espaciado.xs,
    marginBottom: espaciado.md,
  },
  opcionCantidad: {
    flex: 1,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.campo,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.fondo,
  },
  opcionCantidadActiva: {
    borderColor: colores.primario,
    backgroundColor: colores.primarioSuave,
  },
  textoOpcionCantidad: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.textoSuave,
  },
  textoOpcionCantidadActiva: {
    color: colores.primario,
  },
  scroll: {
    flex: 1,
    minHeight: 120,
    marginBottom: espaciado.sm,
  },
  contenidoScroll: {
    paddingBottom: 96,
  },
});
