import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Aviso } from "@/components";
import {
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  tamanosTexto,
} from "@/theme";

export interface PantallaEnConstruccionProps {
  titulo: string;
}

export function PantallaEnConstruccion({ titulo }: PantallaEnConstruccionProps) {
  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
      <View style={estilos.contenido}>
        <Pressable
          onPress={() => router.replace("/")}
          accessibilityRole="link"
          accessibilityLabel="Volver al Menú principal"
          style={estilos.volver}
        >
          <Text style={estilos.textoVolver}>‹ Menú principal</Text>
        </Pressable>

        <Text style={estilos.titulo} accessibilityRole="header">
          {titulo}
        </Text>

        <Aviso texto="Esta pantalla se completa en el siguiente paso del proyecto." />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    flex: 1,
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xxl,
  },
  volver: {
    minHeight: 48,
    alignSelf: "flex-start",
    justifyContent: "center",
    paddingRight: espaciado.md,
  },
  textoVolver: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  titulo: {
    marginTop: espaciado.md,
    marginBottom: espaciado.xl,
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
});
