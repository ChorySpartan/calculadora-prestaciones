import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { Aviso, BotonCompartir } from "@/components";
import {
  AVISO_LEGAL,
  TARJETAS_SABIAS_QUE,
  TEXTOS_SABIAS_QUE,
} from "@/content/informativas";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";

export default function SabiasQueScreen() {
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
              {TEXTOS_SABIAS_QUE.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir testID="compartir-sabias-que" />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_SABIAS_QUE.titulo}
        </Text>

        <Aviso texto={TEXTOS_SABIAS_QUE.aviso} estilo={estilos.aviso} />

        {TARJETAS_SABIAS_QUE.map((tarjeta) => (
          <View
            key={tarjeta.titulo}
            style={estilos.tarjeta}
            accessible
            accessibilityLabel={`${tarjeta.titulo}. ${tarjeta.texto}. ${tarjeta.articulo}. ${TEXTOS_SABIAS_QUE.etiquetaRevision} ${tarjeta.revision}.`}
          >
            <Text style={estilos.tituloTarjeta}>{tarjeta.titulo}</Text>
            <Text style={estilos.textoTarjeta}>{tarjeta.texto}</Text>
            <Text style={estilos.articulo}>{tarjeta.articulo}</Text>
            <Text style={estilos.revision}>
              {TEXTOS_SABIAS_QUE.etiquetaRevision} {tarjeta.revision}
            </Text>
          </View>
        ))}

        <Text style={estilos.avisoLegal}>{AVISO_LEGAL}</Text>
      </ScrollView>

      <BannerAd testID="banner-sabias-que" />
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
    marginBottom: espaciado.lg,
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  aviso: {
    marginBottom: espaciado.lg,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.md,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloTarjeta: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  textoTarjeta: {
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 21,
    color: colores.texto,
  },
  articulo: {
    marginTop: espaciado.md,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  revision: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  avisoLegal: {
    marginTop: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
    textAlign: "center",
  },
});
