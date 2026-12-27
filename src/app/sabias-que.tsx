import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { BotonCompartir } from "@/components";
import {
  TARJETAS_SABIAS_QUE,
  type TarjetaInformativa,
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
  const { width } = useWindowDimensions();
  const anchoPagina = Math.max(1, width - dimensiones.margenLateral * 2);
  const [indiceActivo, setIndiceActivo] = useState(0);
  const listaRef = useRef<FlatList<TarjetaInformativa>>(null);
  const totalTarjetas = TARJETAS_SABIAS_QUE.length;

  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const irATarjeta = (indice: number) => {
    const destino = Math.max(0, Math.min(totalTarjetas - 1, indice));
    setIndiceActivo(destino);
    listaRef.current?.scrollToIndex({ index: destino, animated: true });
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

        <FlatList
          ref={listaRef}
          data={TARJETAS_SABIAS_QUE}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(tarjeta) => tarjeta.titulo}
          getItemLayout={(_, index) => ({
            length: anchoPagina,
            offset: anchoPagina * index,
            index,
          })}
          onMomentumScrollEnd={(evento) => {
            const indice = Math.round(
              evento.nativeEvent.contentOffset.x / anchoPagina,
            );
            setIndiceActivo(Math.max(0, Math.min(totalTarjetas - 1, indice)));
          }}
          renderItem={({ item }) => (
            <View style={[estilos.pagina, { width: anchoPagina }]}>
              <View
                style={estilos.tarjeta}
                accessible
                accessibilityLabel={`${item.titulo}. ${item.texto}. ${item.articulo}. ${TEXTOS_SABIAS_QUE.etiquetaRevision} ${item.revision}.`}
              >
                <Text style={estilos.tituloTarjeta}>{item.titulo}</Text>
                <Text style={estilos.textoTarjeta}>{item.texto}</Text>
                <Text style={estilos.articulo}>{item.articulo}</Text>
                <Text style={estilos.revision}>
                  {TEXTOS_SABIAS_QUE.etiquetaRevision} {item.revision}
                </Text>
              </View>
            </View>
          )}
        />

        <View style={estilos.controles}>
          <Pressable
            onPress={() => irATarjeta(indiceActivo - 1)}
            disabled={indiceActivo <= 0}
            accessibilityRole="button"
            accessibilityLabel="Tarjeta anterior"
            accessibilityState={{ disabled: indiceActivo <= 0 }}
            style={[
              estilos.botonNavegacion,
              indiceActivo <= 0 ? estilos.botonDeshabilitado : null,
            ]}
          >
            <Text
              style={[
                estilos.textoNavegacion,
                indiceActivo <= 0 ? estilos.textoDeshabilitado : null,
              ]}
            >
              ‹
            </Text>
          </Pressable>

          <View style={estilos.indicadores} accessibilityRole="text">
            {TARJETAS_SABIAS_QUE.map((tarjeta, indice) => (
              <View
                key={tarjeta.titulo}
                style={[
                  estilos.indicador,
                  indice === indiceActivo ? estilos.indicadorActivo : null,
                ]}
              />
            ))}
          </View>

          <Pressable
            onPress={() => irATarjeta(indiceActivo + 1)}
            disabled={indiceActivo >= totalTarjetas - 1}
            accessibilityRole="button"
            accessibilityLabel="Tarjeta siguiente"
            accessibilityState={{ disabled: indiceActivo >= totalTarjetas - 1 }}
            style={[
              estilos.botonNavegacion,
              indiceActivo >= totalTarjetas - 1
                ? estilos.botonDeshabilitado
                : null,
            ]}
          >
            <Text
              style={[
                estilos.textoNavegacion,
                indiceActivo >= totalTarjetas - 1
                  ? estilos.textoDeshabilitado
                  : null,
              ]}
            >
              ›
            </Text>
          </Pressable>
        </View>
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
  pagina: {
    paddingRight: espaciado.xs,
  },
  tarjeta: {
    minHeight: 240,
    padding: espaciado.lg,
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
  controles: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: espaciado.md,
  },
  botonNavegacion: {
    width: dimensiones.tactilMinimo,
    height: dimensiones.tactilMinimo,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  botonDeshabilitado: {
    backgroundColor: colores.deshabilitado,
    borderColor: colores.deshabilitado,
  },
  textoNavegacion: {
    fontSize: 28,
    lineHeight: 30,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  textoDeshabilitado: {
    color: colores.textoSobreDeshabilitado,
  },
  indicadores: {
    flexDirection: "row",
    alignItems: "center",
    gap: espaciado.xs,
  },
  indicador: {
    width: 8,
    height: 8,
    borderRadius: radios.pastilla,
    backgroundColor: colores.borde,
  },
  indicadorActivo: {
    backgroundColor: colores.primario,
  },
});
