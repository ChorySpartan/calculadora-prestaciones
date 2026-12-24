import { router } from "expo-router";
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { BotonCompartir } from "@/components";
import { AVISO_LEGAL, POLITICA_PRIVACIDAD } from "@/content/informativas";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";

export default function PoliticaPrivacidadScreen() {
  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.filaSuperior}>
          <Pressable
            onPress={volverAlMenu}
            accessibilityRole="link"
            accessibilityLabel="Volver al Menú principal"
            style={estilos.volver}
          >
            <Text style={estilos.textoVolver}>
              {POLITICA_PRIVACIDAD.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir testID="compartir-politica" />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {POLITICA_PRIVACIDAD.titulo}
        </Text>

        <Text style={estilos.actualizado}>{POLITICA_PRIVACIDAD.actualizado}</Text>
        <Pressable
          onPress={() => {
            void Linking.openURL(POLITICA_PRIVACIDAD.urlPublica).catch(
              () => undefined,
            );
          }}
          accessibilityRole="link"
          accessibilityLabel={`Abrir política de privacidad en ${POLITICA_PRIVACIDAD.urlPublica}`}
          style={estilos.enlacePrivacidad}
        >
          <Text style={estilos.textoEnlace}>{POLITICA_PRIVACIDAD.urlPublica}</Text>
        </Pressable>
        <Text style={estilos.introduccion}>
          {POLITICA_PRIVACIDAD.introduccion}
        </Text>

        {POLITICA_PRIVACIDAD.secciones.map((seccion) => (
          <View key={seccion.titulo} style={estilos.tarjeta}>
            <Text style={estilos.tituloSeccion} accessibilityRole="header">
              {seccion.titulo}
            </Text>
            {seccion.parrafos.map((parrafo) => (
              <Text key={parrafo} style={estilos.parrafo}>
                {parrafo}
              </Text>
            ))}
          </View>
        ))}

        <Text style={estilos.avisoLegal}>{AVISO_LEGAL}</Text>
      </ScrollView>

      <BannerAd testID="banner-politica" />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xxxl,
  },
  volver: {
    minHeight: 48,
    alignSelf: "flex-start",
    justifyContent: "center",
    paddingRight: espaciado.md,
  },
  filaSuperior: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textoVolver: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  titulo: {
    marginTop: espaciado.sm,
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  actualizado: {
    marginBottom: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  enlacePrivacidad: {
    minHeight: 48,
    justifyContent: "center",
    marginBottom: espaciado.sm,
  },
  textoEnlace: {
    fontSize: tamanosTexto.etiqueta,
    color: colores.primario,
    fontWeight: pesosTexto.seminegrita,
    textDecorationLine: "underline",
  },
  introduccion: {
    marginBottom: espaciado.lg,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 21,
    color: colores.texto,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.md,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloSeccion: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  parrafo: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 21,
    color: colores.texto,
  },
  avisoLegal: {
    marginTop: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
    textAlign: "center",
  },
});
