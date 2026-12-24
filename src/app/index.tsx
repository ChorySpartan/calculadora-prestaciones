import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { BotonCompartir, TarjetaMenu } from "@/components";
import { TEXTOS_COMPARTIR } from "@/content/compartir";
import {
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  tamanosTexto,
} from "@/theme";

interface OpcionMenu {
  titulo: string;
  icono: string;
  ruta: "/prestaciones" | "/salario-liquido" | "/horas-extras" | "/sabias-que";
  variante?: "normal" | "suave";
}

const OPCIONES_MENU: readonly OpcionMenu[] = [
  {
    titulo: "Prestaciones",
    icono: "▤",
    ruta: "/prestaciones",
  },
  {
    titulo: "Salario Líquido",
    icono: "▥",
    ruta: "/salario-liquido",
  },
  {
    titulo: "Horas Extras",
    icono: "◷",
    ruta: "/horas-extras",
  },
  {
    titulo: "Sabías que...",
    icono: "ⓘ",
    ruta: "/sabias-que",
    variante: "suave",
  },
];

export default function MenuPrincipalScreen() {
  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.filaTitulo}>
          <Text style={estilos.titulo} accessibilityRole="header">
            Menú principal
          </Text>
          <BotonCompartir testID="compartir-menu" />
        </View>
        <Text style={estilos.subtituloCompartir}>
          {TEXTOS_COMPARTIR.subtituloMenu}
        </Text>

        <View style={estilos.tarjetas}>
          {OPCIONES_MENU.map((opcion) => (
            <TarjetaMenu
              key={opcion.ruta}
              titulo={opcion.titulo}
              icono={opcion.icono}
              variante={opcion.variante}
              onPress={() => router.push(opcion.ruta)}
              testID={`menu-${opcion.ruta}`}
            />
          ))}
        </View>

        <View style={estilos.pie}>
          <Text style={estilos.legal}>
            Cálculo de referencia, no constituye asesoría legal.
          </Text>
          <Text style={estilos.legal}>Datos actualizados al año 2026.</Text>

          <Pressable
            onPress={() => router.push("/politica-privacidad")}
            accessibilityRole="link"
            accessibilityLabel="Política de Privacidad"
            style={estilos.enlaceBoton}
          >
            <Text style={estilos.enlace}>Política de Privacidad</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/contacto")}
            accessibilityRole="link"
            accessibilityLabel="Contacto"
            style={estilos.enlaceBoton}
          >
            <Text style={estilos.enlace}>Contacto</Text>
          </Pressable>
        </View>
      </ScrollView>

      <BannerAd testID="banner-menu" />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    flexGrow: 1,
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.xxl,
    paddingBottom: espaciado.xxxl,
  },
  filaTitulo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: espaciado.xs,
  },
  titulo: {
    flex: 1,
    marginRight: espaciado.md,
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  subtituloCompartir: {
    marginBottom: espaciado.xl,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
    textAlign: "right",
  },
  tarjetas: {
    gap: dimensiones.separacionTarjetas,
  },
  pie: {
    marginTop: espaciado.xxxl,
    alignItems: "center",
  },
  legal: {
    marginBottom: espaciado.xs,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 20,
    color: colores.textoSuave,
    textAlign: "center",
  },
  enlaceBoton: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: espaciado.md,
  },
  enlace: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
    textDecorationLine: "underline",
  },
});
